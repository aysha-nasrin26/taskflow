import axios from "axios";

/*Instead of writing custom axios object create*/
const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
    /*communicate brows i ued json data*/
});
/*pro full ued it*/
export default api;