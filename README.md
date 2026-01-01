# Distributed System Simulator ⚙️

An interactive visual simulator that demonstrates how failures propagate
through distributed systems and microservice architectures in real time.

This project models **cascading failures**, **service stress**, and **recovery**
patterns inspired by real-world SRE and DevOps incidents.

## 🚀 What This Project Demonstrates

- How failures in one service impact dependent services
- Cascading failure behavior (AUTH → API → DB)
- Stress accumulation and gradual recovery
- Real-time system state visualization
- Event-based system logging (similar to monitoring tools)

This is **not a game** — it is a **conceptual simulation** of production-like
distributed system behavior.

## 🧩 System Architecture

The simulated system consists of three core services:

- **AUTH** — Authentication & access control service  
- **API** — Core business logic and request orchestration  
- **DB** — Persistent data storage layer  

### Dependency Flow
AUTH → API → DB

Failures propagate automatically across these dependencies.

## 🎮 How to Use

1. Use the **System Controls panel** on the left
2. Inject failures into individual services:
   - 🔥 Crash AUTH
   - ⚠️ Overload API
   - 💥 Stress DB
3. Observe how stress and failures cascade across the system
4. Monitor system reactions in the **System Thoughts** panel
5. Use **Recover System** to gradually restore service health

## 🧠 Key Concepts Modeled

- Cascading failures
- Service health & stress metrics
- Recovery dynamics
- Dependency-based failure amplification
- Observability-style event logging

## 🛠 Tech Stack

- **Next.js** (App Router)
- **React**
- **TypeScript**
- **HTML Canvas API**
- **Tailwind CSS**

## 📂 Project Structure

app/ → Main application pages & layout
components/ → UI components (Canvas, Control Panel, Logs)
engine/ → Core simulation logic & system state
public/ → Static assets

## 🎯 Why This Project

Modern production systems often fail **not because of a single bug**, but due to
**cascading effects across distributed services**.

This project was built to:
- Visualize those failure patterns
- Improve intuition around system design
- Demonstrate SRE / DevOps thinking through code


## 📌 Future Improvements

- Node hover tooltips (health, stress, dependencies)
- Auto-demo / replay mode
- Incident timeline replay
- Failure wave animations
- Metrics panel (latency, error rate simulation)


