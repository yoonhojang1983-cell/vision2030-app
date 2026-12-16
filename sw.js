/* 설치 조건을 채우는 가장 작은 서비스 워커 — 아무것도 저장하지 않고 그대로 인터넷에서 받음 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
