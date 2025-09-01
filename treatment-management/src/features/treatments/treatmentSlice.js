import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getTreatments, postTreatment, deleteTreatment } from "../../api/api";
import { toast } from "react-toastify";

// Fetch all treatments
export const fetchTreatments = createAsyncThunk("treatments/fetch", async () => {
  const { data } = await getTreatments();
  return data;
});

// Add new treatment (prevent duplicates)
export const addTreatment = createAsyncThunk(
  "treatments/add",
  async (treatment, { getState }) => {
    const existing = getState().treatments.treatments;
    if (existing.find((t) => t.name === treatment.name)) {
      toast.error("Treatment already exists!");
      return;
    }
    const { data } = await postTreatment(treatment);
    toast.success("Treatment added!");
    return data;
  }
);

// Remove treatment (ensure id is number)
export const removeTreatment = createAsyncThunk(
  "treatments/remove",
  async (id, { rejectWithValue }) => {
    try {
      const numericId = Number(id); // <-- convert id to number
      await deleteTreatment(numericId);
      return numericId; // return number for filtering
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Delete failed";
      return rejectWithValue(message);
    }
  }
);

const treatmentSlice = createSlice({
  name: "treatments",
  initialState: {
    treatments: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearTreatments: (state) => {
      state.treatments = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTreatments.fulfilled, (state, action) => {
        state.treatments = action.payload || [];
      })
      .addCase(addTreatment.fulfilled, (state, action) => {
        if (action.payload) state.treatments.push(action.payload);
      })
      .addCase(removeTreatment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeTreatment.fulfilled, (state, action) => {
        state.loading = false;
        state.treatments = state.treatments.filter((t) => t.id !== action.payload);
        toast.success("Treatment removed!");
      })
      .addCase(removeTreatment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
        toast.error(state.error || "Failed to remove treatment");
      });
  },
});

export const { clearTreatments } = treatmentSlice.actions;
export default treatmentSlice.reducer;
