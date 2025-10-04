import http from 'k6/http';
import { sleep, check } from 'k6';



export const options = {
    stages: [
        { duration: '30s', target: 20 }, // ramp-up to 20 VUs
        { duration: '1m', target: 20 },  // stay for 1 minute
        { duration: '20s', target: 0 },  // ramp-down
    ],
    thresholds: {
        http_req_failed: ['rate<0.01'],      // <1% failures allowed
        http_req_duration: ['p(95)<500'],    // 95% of requests < 500ms
    },
};

export default function () {
    // Base URL
    const baseUrl = 'http://127.0.0.1:5000';

    // Example: Adding headers (if needed)
    const params = {
        headers: {
            'Content-Type': 'application/json',
            // 'Authorization': 'Bearer <token>',   // use this if API is protected
        },
    };


    const res1 = http.get(`${baseUrl}/hello1`, params);
    check(res1, { 'GET /hello1 status 200': (r) => r.status === 200 });


    const res2 = http.get(`${baseUrl}/hello2`, params);
    check(res2, { 'GET /hello2 status 200': (r) => r.status === 200 });


    const res3 = http.get(`${baseUrl}/hello3`, params);
    check(res3, { 'GET /hello3 status 200': (r) => r.status === 200 });

    // Example: Sending POST request
    // const payload = JSON.stringify({ name: "test" });
    // const resPost = http.post(`${baseUrl}/api`, payload, params);

    // Wait between iterations to simulate user think time
    sleep(1);
}
