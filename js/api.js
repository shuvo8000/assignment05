function getAllIssues(callback) {
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then(function(res) {
      return res.json();
    })
    .then(function(data) {
      callback(data.data);
    });
}