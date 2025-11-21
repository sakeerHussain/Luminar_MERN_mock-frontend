import {BaseUrl} from "./baseUrl";
import commonApi from "./commonApi";

export const createTask = async (reqBody) => {
  return await commonApi("post", BaseUrl + "/api/tasks", reqBody);
};

export const getTasks = async (reqBody) => {
  return await commonApi("get", BaseUrl + "/api/tasks", "");
};
