function apiRequest(url, method, data, callback) {
  if (method == 'DELETE') {
    $.ajax({
      type: method,
      url: url,
      success: function (res) { console.log(res) },
      error: function (res) { console.error(res) }
    });
    return
  }
  $.ajax({
    type: method,
    url: url,
    data: JSON.stringify(data),
    contentType: "application/json",
    success: function (response) {
      callback(response);
    },
    error: function (response) {
      console.error(response);
    }
  });
}

export default apiRequest;