# Cloud Computing & Distributed Data Infrastructure Portfolio

## Executive Summary
A multi-component **Cloud Computing & Distributed Systems** project demonstrating hands-on implementation across **Amazon Web Services (AWS S3)**, **Google Cloud / Firebase (Cloud Firestore NoSQL)**, **concurrent Java transaction processing**, and an architectural **Cloud vs. Traditional On-Premises Infrastructure** evaluation[cite: 28, 29, 30, 31, 34].

> **Relevance to Data & Supply Chain Analytics:** Modern supply chain analytics pipelines rely on scalable cloud object storage (such as AWS S3 data lakes), low-latency NoSQL event stores (Firestore), and cloud cost/scalability governance—foundational capabilities demonstrated across these modules[cite: 28, 29, 31, 34].

---

## Key Technical Modules

### 1. Cloud Object Storage & Access Governance (`AWS/`)
* **Amazon S3 Bucket Provisioning:** Created and configured an S3 bucket (`dulanjana-assignment2` in `us-east-1`) for cloud object hosting and static web delivery (`index.html`)[cite: 31, 33].
* **JSON Bucket Policy & Permissions:** Authored and applied a custom IAM/S3 JSON bucket policy (`PublicReadGetObject` granting `s3:GetObject`) to govern object-level read access[cite: 32].

### 2. Cloud NoSQL Database & Real-Time Web Integration (`Firestore/`)
* **Cloud Firestore Provisioning:** Configured a Google Firebase / Cloud Firestore NoSQL database (`firestore-moviez`) with document collections (`movies`) storing structured fields (`movie_name`, `movie_rating`, `movie_date` timestamp)[cite: 34, 36, 37].
* **SDK Integration & Security Rules:** Integrated the Firebase JavaScript SDK (`initializeApp`, `getAnalytics`) with a client web interface (*Perfect Movie Review App*) and configured Firestore security rules[cite: 34, 35, 36].

### 3. Concurrent Transaction Processing (`AkkaBankProject/`)
* **Java Concurrency & State Isolation:** Implemented a modular Java banking transaction system (`BankAccount`, `Deposit`, `Withdrawal`, `Main`) designed for isolated, message-driven financial operations[cite: 30].

### 4. Cloud vs. Traditional Infrastructure Research (`Cloud vs Traditional-Research Based Report.pdf`)
* **Architectural & Cost Trade-Off Analysis:** Evaluated **IaaS, PaaS, and SaaS** cloud models (AWS, Google Cloud, Microsoft Azure) against traditional on-premises hosting across **TCO (Pay-as-you-go vs. CapEx hardware maintenance)**, elastic scalability, security, and reliability, illustrated through the **Netflix** cloud migration case study[cite: 28, 29].

---

## Repository Structure
* `AWS/` — Amazon S3 bucket configuration, JSON bucket policy, and object upload walkthrough captures[cite: 28, 31, 32, 33]
* `Firestore/` — Google Cloud Firestore setup, security rules, Firebase SDK integration, and NoSQL document captures[cite: 28, 34, 35, 36, 37]
* `AkkaBankProject/` — Java source files for concurrent account, deposit, and withdrawal workflows[cite: 28, 30]
* `Cloud vs Traditional-Research Based Report.pdf` — Comparative research paper on cloud vs. on-premises infrastructure[cite: 28, 29]

---

## Visuals & Architecture Walkthrough

<!-- Drag and drop your AWS S3, Firestore, or architecture screenshots below (leave a blank line above and below each image) -->
<img width="311" height="406" alt="image" src="https://github.com/user-attachments/assets/ef4f9a0d-db7d-499d-a97d-66627a8a8fb3" />
<img width="722" height="390" alt="image" src="https://github.com/user-attachments/assets/c4f0fbdd-4b43-4742-9a14-505f115d5efd" />
<img width="722" height="383" alt="image" src="https://github.com/user-attachments/assets/2fb58c92-cad4-41cc-833a-b9cfabc6fcfa" />
<img width="725" height="384" alt="image" src="https://github.com/user-attachments/assets/4218c76d-bb88-4df3-a1c5-041a31e73854" />
<img width="704" height="382" alt="image" src="https://github.com/user-attachments/assets/8e5b76b6-03de-4f01-8d47-512510ddd878" />
<img width="711" height="386" alt="image" src="https://github.com/user-attachments/assets/af69d903-e3b3-413c-8d77-8c10ce4cc273" />

