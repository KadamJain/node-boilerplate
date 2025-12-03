function _200({ message = 'Success', data = {} }) {
  return {
    status: 200,
    message,
    data,
  };
}

function _201({ message = 'Created', data = {} }) {
  return {
    status: 201,
    message,
    data,
  };
}

function _400({ message = 'Error', data = {} }) {
  return {
    status: 400,
    message,
    data,
  };
}

module.exports = { _200, _201, _400 };
