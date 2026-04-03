const http = require("http");

const server = http.createServer((req, res) => {
  // Thiết lập Header để trình duyệt hiểu nội dung là HTML (UTF-8)
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  if (req.url === "/" || req.url === "/home") {
    res.end("<h1>This is home Page.</h1>"); // [cite: 15]
  } else if (req.url === "/student") {
    res.end("<h1>This is student Page.</h1>"); // [cite: 18]
  } else if (req.url === "/admin") {
    res.end("<h1>This is admin Page.</h1>"); // [cite: 29]
  } else if (req.url === "/data") {
    // Thiết lập lại Header cho dữ liệu JSON
    res.setHeader("Content-Type", "application/json");
    const jsonData = { message: "Hello World JSON" }; // [cite: 42]
    res.end(JSON.stringify(jsonData));
  } else {
    // Xử lý các yêu cầu không hợp lệ
    res.statusCode = 404;
    res.end("<h1>Invalid Request!</h1>"); // [cite: 45]
  }
});

const PORT = 8080;
server.listen(PORT, () => {
  console.log(`Node.js web server at port ${PORT} is running..`); // [cite: 8]
});
