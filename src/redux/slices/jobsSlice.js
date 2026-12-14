import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const BASE_URL = "https://strive-benchmark.herokuapp.com/api/jobs";

export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async (company, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}?company=${encodeURIComponent(company)}`);
      if (!res.ok) return rejectWithValue("Errore nel caricamento dei lavori");
      const json = await res.json();
      return json.data;
    } catch {
      return rejectWithValue("Errore di rete");
    }
  }
);

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    list: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
    currentRequestId: null,
  },
  reducers: {
    clearJobs(state) {
      state.list = [];
      state.status = "idle";
      state.error = null;
      state.currentRequestId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        // ignora risposte vecchie arrivate dopo una ricerca più recente
        if (state.currentRequestId !== action.meta.requestId) return;
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.status = "failed";
        state.error = action.payload || "Errore sconosciuto";
      });
  },
});

export const { clearJobs } = jobsSlice.actions;
export default jobsSlice.reducer;