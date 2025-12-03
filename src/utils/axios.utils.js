const axios = require('axios');

async function axiosAPI({
  baseURL,
  url,
  method = 'GET',
  headers = {},
  queryParams = {},
  requestBody = {},
}) {
  const config = {
    baseURL,
    url,
    method,
    headers,
    params: queryParams,
    data: requestBody,
  };
  try {
    const response = await axios.request(config);
    return response.data;
  } catch (err) {
    console.log('Axios error', err);
    return false;
  }
}

module.exports = {
  axiosAPI,
};
