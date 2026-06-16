import { createSlice } from '@reduxjs/toolkit'
import { getData } from '../api/todoapi'

interface Images {
  id: number;
  imageName: string;
}

interface IData {
  id: number;
  name: string;
  description: string;
  images: Images[];
  isCompleted: boolean;
}

export interface todoState {
  data: IData[];
  isLoading: boolean;
  isError: boolean;
}

const initialState: todoState = {
  data: [],
  isLoading: false,
  isError: false,
}

export const todoSlice = createSlice({
  name: 'Todo',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getData.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getData.fulfilled, (state, { payload }) => {
      state.isLoading = false
      state.isError = false
      state.data = payload
    })
    builder.addCase(getData.rejected, (state) => {
      state.isLoading = false
      state.isError = true
    })
  }
})

export default todoSlice.reducer