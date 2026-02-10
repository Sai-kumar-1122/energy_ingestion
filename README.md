<<<<<<< HEAD

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).






# High-Scale Energy Ingestion Engine ⚡

## Project Overview

The High-Scale Energy Ingestion Engine is a backend service built using **NestJS** and **PostgreSQL** to process real-time telemetry data from Smart Meters and Electric Vehicles (EVs).

The system is designed to handle **high-frequency data streams arriving every 60 seconds from 10,000+ devices**, enabling fleet operators to monitor energy usage, vehicle performance, and charging efficiency.

This project focuses on building a scalable ingestion layer that supports heavy write operations while still delivering fast analytical insights.

---

## What I Implemented

### ✅ Polymorphic Ingestion Layer
Developed a single ingestion API capable of identifying and processing two different telemetry streams:

**Meter Stream**
- meterId  
- kwhConsumedAc  
- voltage  
- timestamp  

**Vehicle Stream**
- vehicleId  
- soc (State of Charge)  
- kwhDeliveredDc  
- batteryTemp  
- timestamp  

The system validates incoming data and routes it to the appropriate persistence flow.

---

### ✅ Hot and Cold Data Architecture

To support both operational queries and long-term analytics, I designed a **Hot + Cold storage strategy**.

**Hot Store (Live Tables)**
- Stores only the most recent device status.
- Implemented using **UPSERT** to prevent duplicate records.
- Enables instant dashboard queries without scanning large datasets.

Tables:
- vehicle_live  
- meter_live  

**Cold Store (Historical Tables)**
- Append-only tables storing every telemetry record.
- Optimized for time-based queries and reporting.
- Ensures a complete audit trail of device activity.

Tables:
- vehicle_history  
- meter_history  

---

### ✅ Efficient Persistence Strategy

- Used **INSERT** operations for historical data.
- Used **UPSERT** for live device state.
- Added composite indexes on `(deviceId, timestamp)` to prevent full table scans.
- Designed the schema for write-heavy workloads.

---

### ✅ Analytical Endpoint

Implemented:


GET /v1/analytics/performance/:vehicleId


This endpoint returns a 24-hour performance summary including:

- Total AC energy consumed  
- Total DC energy delivered  
- Efficiency ratio (DC / AC)  
- Average battery temperature  

All queries are time-filtered and index-supported to ensure high performance.

---

### ✅ Efficiency Monitoring Logic

Since AC power consumed is always higher than DC power delivered due to conversion losses, the system calculates charging efficiency.

Low efficiency may indicate:

- Charger faults  
- Energy leakage  
- Hardware inefficiencies  

This provides actionable insights for fleet operators.

---

## Performance Considerations

The system is built with scalability in mind and can support millions of daily records by applying:

- Indexed queries  
- Append-only writes  
- Time-based filtering  
- Connection pooling  
- Optimized schema design  

The analytical queries are structured specifically to **avoid full table scans**.

---

## Future Scalability

The architecture allows easy evolution into an event-driven pipeline:


Potential improvements:

- Table partitioning by timestamp  
- Redis caching for analytics  
- Batch inserts  
- Read replicas  
- Materialized views  

---

## Tech Stack

- NestJS (TypeScript)  
- PostgreSQL  
- TypeORM  
- REST APIs  
- Class Validator  

---

## Outcome

This project demonstrates the ability to design and implement a backend system capable of:

- Handling high-volume telemetry ingestion  
- Supporting real-time operational queries  
- Delivering fast analytical insights  
- Avoiding performance bottlenecks  
- Scaling for future growth  

The system is intentionally designed to avoid full table scans by enforcing indexed and time-bound queries.


Author: saikumar upputuru 
Role: Backend Developer
=======
# zynetic_proj_backend
>>>>>>> 9c5eadadea3f521f3af33243991ce1c5e4618a97
