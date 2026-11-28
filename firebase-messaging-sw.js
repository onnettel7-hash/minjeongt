// 앱이 닫혀 있을 때 오는 알림을 띄운다(알림을 누르면 앱이 열린다)
importScripts('config.js');
importScripts(self.MJT.sdk + 'firebase-app-compat.js');
importScripts(self.MJT.sdk + 'firebase-messaging-compat.js');
firebase.initializeApp(self.MJT.fb);
firebase.messaging();

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (const c of list) if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) return c.focus();
    return clients.openWindow('./');
  }));
});
