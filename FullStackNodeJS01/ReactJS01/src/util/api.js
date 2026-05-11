import instance from './axios.customize';

const createUserApi = (name, email, password) => {
  const URL_API = "/v1/api/register";
  const data = {
    name, email, password
  }

  return instance.post(URL_API, data)
}

const loginApi = (email, password) => {
  const URL_API = "/v1/api/login";
  const data = {
    email, password
  }

  return instance.post(URL_API, data)
}

const getUserApi = () => {
  const URL_API = "/v1/api/user";
  return instance.get(URL_API)
}

export {
  createUserApi, loginApi, getUserApi
}
