self.addEventListener("install", event => {
    event.waitUntil(
        caches.open("marketpro-cache").then(cache => {
            return cache.addAll([
                "/",
                "/index.html"
            ]);
        })
    );
});