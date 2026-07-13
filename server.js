import http from 'http';
const PORT = 3001;

const server = http.createServer((req,res)=>{

    const data = {
        message: "Hello! server is live",
        pid: process.pid, 
        status: "OK",
        timestamp: new Date().toISOString()

     }

    res.end(JSON.stringify(data))
}
)
server.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
    console.log(`PID: ${process.pid}`);
});