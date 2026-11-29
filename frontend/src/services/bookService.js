import API from "./api";

// Get All Books
export const getAllBooks = () => {
  return API.get("/");
};