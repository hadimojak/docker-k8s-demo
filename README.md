# استارتر Docker و Kubernetes

یک پروژه خیلی کوچک برای یادگیری کانتینر:

| بخش | کار |
|-----|-----|
| `backend/` | API با Express (`/health` و `/api/messages`) |
| `frontend/` | صفحه HTML + nginx که `/api/` را به backend می‌فرستد |
| `k8s/` | همان اپ روی Minikube |

```text
مرورگر → frontend:8080 → nginx → backend:3000 → JSON
```

---

## پیش‌نیاز

- Docker Desktop روشن باشد
- برای بخش Kubernetes: `minikube` و `kubectl`

---

## ۱) لوکال بدون Docker

```powershell
cd backend
npm i
npm start
```

باز کن: http://localhost:3000/health

---

## ۲) Docker

```powershell
docker network create demo-net

docker build -t demo-backend:1.0 ./backend
docker run -d --name backend --network demo-net -p 3000:3000 demo-backend:1.0

docker build -t demo-frontend:1.0 ./frontend
docker run -d --name frontend --network demo-net -p 8080:80 demo-frontend:1.0
```

- API: http://localhost:3000/api/messages  
- صفحه: http://localhost:8080  

پاک‌سازی:

```powershell
docker rm -f frontend backend
docker network rm demo-net
```

---

## ۳) Kubernetes (Minikube)

```powershell
docker rm -f frontend backend
docker network rm demo-net

minikube start --driver=docker
docker build -t demo-backend:1.0 ./backend
docker build -t demo-frontend:1.0 ./frontend
minikube image load demo-backend:1.0
minikube image load demo-frontend:1.0

kubectl apply -f .\k8s\app.yaml
kubectl get pods
minikube service frontend --url
```

---

## واژه‌های مهم

| واژه | معنی ساده |
|------|-----------|
| Image | بسته آماده برنامه |
| Container | همان Image وقتی در حال اجرا است |
| Network | کانتینرها همدیگر را با اسم پیدا می‌کنند |
| Pod | واحد اجرا در Kubernetes |
| Service | آدرس ثابت برای رسیدن به Podها |

---

## فایل‌های ارائه (۱۵ دقیقه)

| فایل | کاربرد |
|------|--------|
| `docs/presentation.pdf` | اسلایدهای ارائه |
| `docs/speaker-notes.pdf` | متن صحبت‌های حین ارائه |
