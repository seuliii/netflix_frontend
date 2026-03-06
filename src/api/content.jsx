import {client} from "@/api/client.jsx";

export const getContentList = () => client.post('/api/show/shows');
