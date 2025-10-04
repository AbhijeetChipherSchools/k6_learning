import http from 'k6/http';
import { check } from 'k6';

/*
Test Types:
- Load Test: Simulate typical traffic
- Stress Test: Increase load to breaking point
- Soak Test: Long-duration stability test
*/

/*
* this is the individual test
* */
export const options = {
    scenarios: {
        hello1_scenario: {
            executor: 'ramping-vus',
            stages: [
                { duration: '10s', target: 10 },
                { duration: '30s', target: 10 },
                { duration: '10s', target: 0 },
            ],
            exec: 'testHello1',
        },
        hello2_scenario: {
            executor: 'ramping-vus',
            stages: [
                { duration: '10s', target: 20 },
                { duration: '30s', target: 20 },
                { duration: '10s', target: 0 },
            ],
            exec: 'testHello2',
        },
        hello3_scenario: {
            executor: 'ramping-vus',
            stages: [
                { duration: '10s', target: 15 },
                { duration: '30s', target: 15 },
                { duration: '10s', target: 0 },
            ],
            exec: 'testHello3',
        },
    },
};

const BASE_URL = 'http://127.0.0.1:5000';


const params = {
    headers: {
        'Content-Type': 'application/json',
        // 'Authorization': 'Bearer <token>'
    },
};

export function testHello1() {
    const res = http.get(`${BASE_URL}/hello1`, params);
    check(res, { 'GET /hello1 success': (r) => r.status === 200 });
}


export function testHello2() {
    const res = http.get(`${BASE_URL}/hello2`, params);
    check(res, { 'GET /hello2 success': (r) => r.status === 200 });
}


export function testHello3() {
    const res = http.get(`${BASE_URL}/hello3`, params);
    check(res, { 'GET /hello3 success': (r) => r.status === 200 });
}
