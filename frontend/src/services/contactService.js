import axios from "axios";

// PHP Contact API URL
const API_URL = `${import.meta.env.VITE_API_BASE_URL}/routes/contact.php`;

// Axios instance
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Submit contact message
const submitMessage = async (contactData) => {
  const response = await api.post("", contactData);

  return response.data;
};

const contactService = {
  submitMessage,
};

export default contactService;
