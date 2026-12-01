/* AWS CSE3015 revision – question bank part B (modules 7–11) */

/* ---------------- MODULE 7 ---------------- */
MODULES.push({
  id: 7,
  title: "EC2 Instance Types & Purchase Options",
  short: "Instance families, On-Demand, RI, Savings Plans, Spot, Dedicated",
  theory: `
<h3>Instance families</h3>
<table>
<tr><th>Family</th><th>Prefixes</th><th>Best for</th></tr>
<tr><td><b>General Purpose</b></td><td>M, T, A, Mac</td><td>Balanced CPU/memory/network – web servers, code repositories, dev/test. <b>T</b> = burstable (CPU credits).</td></tr>
<tr><td><b>Compute Optimized</b></td><td>C</td><td>High-performance processors – batch processing, high-performance web servers, scientific modeling, dedicated gaming servers, ML inference.</td></tr>
<tr><td><b>Memory Optimized</b></td><td>R, X, z, u (High Memory)</td><td>Large datasets in memory – in-memory databases, real-time big-data analytics, high-performance relational/NoSQL DBs.</td></tr>
<tr><td><b>Storage Optimized</b></td><td>I, D, H</td><td>High sequential read/write to large <b>local</b> datasets – data warehousing, distributed file systems, OLTP, log processing.</td></tr>
<tr><td><b>Accelerated Computing</b></td><td>P, G, Trn, Inf, F</td><td>Hardware accelerators (GPU/FPGA/Trainium/Inferentia) – ML training & inference, graphics, video rendering, HPC.</td></tr>
</table>

<h3>Purchase / pricing options</h3>
<table>
<tr><th>Option</th><th>Key facts</th><th>Use case</th></tr>
<tr><td><b>On-Demand</b></td><td>No commitment; pay per second (Linux, 60 s min) or hour</td><td>Short-term, spiky, unpredictable workloads that can't be interrupted; dev/test</td></tr>
<tr><td><b>Reserved Instances</b></td><td>1- or 3-year term for a specific config; <b>Standard up to 72%</b> off, <b>Convertible up to 66%</b> (can change family/OS/tenancy). Payment: <b>All / Partial / No upfront</b> (All upfront = biggest discount)</td><td>Steady-state, predictable usage (e.g. a database running 24×7)</td></tr>
<tr><td><b>Savings Plans</b></td><td>Commit to a consistent <b>$/hour</b> spend for 1 or 3 years. <b>Compute SP</b> (up to 66%) applies to EC2 any family/Region, Fargate, Lambda. <b>EC2 Instance SP</b> (up to 72%) – fixed family in a Region</td><td>Flexible long-term savings</td></tr>
<tr><td><b>Spot Instances</b></td><td>Spare capacity, <b>up to 90%</b> off; can be interrupted with a <b>2-minute notice</b></td><td>Fault-tolerant, flexible workloads – batch, CI, big data, image rendering</td></tr>
<tr><td><b>Dedicated Hosts</b></td><td>Entire physical server for you; visibility of sockets/cores</td><td><b>Bring-your-own server-bound licenses</b>, compliance</td></tr>
<tr><td><b>Dedicated Instances</b></td><td>Single-tenant hardware, but no control of host placement</td><td>Isolation requirements</td></tr>
<tr><td><b>On-Demand Capacity Reservations</b></td><td>Reserve capacity in a <b>specific AZ</b> for any duration, no term; billed at On-Demand rate</td><td>Guaranteed capacity for events / DR</td></tr>
</table>

<h3>Cost optimisation</h3>
<ul>
<li><b>Right-size</b> – pick the cheapest type that meets performance (use AWS Compute Optimizer, CloudWatch metrics).</li>
<li><b>Increase elasticity</b> – Auto Scaling; stop dev/test instances out of office hours.</li>
<li><b>Choose the right pricing model</b> – baseline on RIs/Savings Plans, spikes On-Demand, interruptible jobs on Spot.</li>
<li><b>Measure & monitor</b> – Cost Explorer, AWS Budgets, tags.</li>
</ul>`,
  qs: [
    Q("Which instance family is BEST for a general web server or code repository with balanced resource needs?",
      ["Compute optimized (C)", "General purpose (M/T)", "Memory optimized (R)", "Storage optimized (I)"], 1,
      "General purpose instances balance compute, memory and networking for diverse workloads."),
    Q("A company runs batch processing, scientific modeling and dedicated gaming servers needing high-performance CPUs. Which family?",
      ["General purpose", "Compute optimized", "Memory optimized", "Storage optimized"], 1,
      "Compute optimized (C family) instances suit compute-bound applications that benefit from high-performance processors."),
    Q("Which family is designed for in-memory databases and real-time processing of large datasets in memory?",
      ["Memory optimized (R/X)", "Compute optimized (C)", "Accelerated computing (P/G)", "General purpose (T)"], 0,
      "Memory optimized instances deliver fast performance for workloads that process large datasets in memory."),
    Q("A big-data cluster needs high sequential read/write throughput to very large datasets on local storage. Which family?",
      ["General purpose", "Memory optimized", "Storage optimized", "Accelerated computing"], 2,
      "Storage optimized (I, D, H) instances provide high, low-latency IOPS to local storage – data warehousing and distributed file systems. (CertSafari.)"),
    Q("Which family should you use for training deep-learning models on GPUs?",
      ["Compute optimized", "Accelerated computing (P/G/Trn)", "Storage optimized", "General purpose"], 1,
      "Accelerated computing instances use GPUs or ML accelerators for ML training, graphics and HPC."),
    Q("Which pricing option lets you pay only for what you use with NO upfront commitment and NO risk of interruption?",
      ["Reserved Instances", "On-Demand Instances", "Spot Instances", "Savings Plans"], 1,
      "On-Demand: no commitment, per-second/hour billing. Spot has no commitment but can be interrupted. (Educative sample.)"),
    Q("A database will run 24×7 for the next 3 years on the same instance type. Which option gives the GREATEST discount?",
      ["On-Demand", "Standard Reserved Instance, 3-year, All Upfront", "Convertible RI, 1-year, No Upfront", "Dedicated Instance"], 1,
      "Standard RIs offer up to 72% off; longer terms and more upfront payment give the biggest discount."),
    Q("A company commits to $10/hour of compute for 1 year and wants the discount to apply across EC2, AWS Fargate and AWS Lambda. Which option?",
      ["EC2 Instance Savings Plan", "Compute Savings Plan", "Standard Reserved Instance", "Spot Fleet"], 1,
      "Compute Savings Plans apply automatically across EC2 (any family, size, Region, OS), Fargate and Lambda."),
    Q("Which option offers up to 90% off On-Demand but may be interrupted by AWS?",
      ["Reserved Instances", "Spot Instances", "Dedicated Hosts", "Capacity Reservations"], 1,
      "Spot Instances use spare EC2 capacity at steep discounts, suitable for fault-tolerant workloads."),
    Q("How much warning does AWS give before interrupting a Spot Instance?",
      ["No warning", "30 seconds", "2 minutes", "1 hour"], 2,
      "EC2 sends a Spot interruption notice two minutes before reclaiming the instance."),
    Q("A company wants to use its existing per-socket server-bound software licences on AWS. Which option should it choose?",
      ["Dedicated Hosts", "Spot Instances", "On-Demand Instances", "Savings Plans"], 0,
      "Dedicated Hosts give a physical server with visibility of sockets and cores, enabling BYOL of server-bound licences."),
    Q("What is the difference between Dedicated Instances and Dedicated Hosts?",
      ["There is no difference", "Dedicated Instances run on single-tenant hardware but give no visibility/control over host sockets and placement; Dedicated Hosts do", "Dedicated Hosts are shared with other customers", "Dedicated Instances are free"], 1,
      "Both are single-tenant; only Dedicated Hosts give host-level visibility needed for licensing."),
    Q("A company needs guaranteed EC2 capacity in a specific Availability Zone next weekend, without a 1- or 3-year commitment. Which option?",
      ["Standard Reserved Instance", "On-Demand Capacity Reservation", "Spot Instance", "Compute Savings Plan"], 1,
      "Capacity Reservations reserve capacity in a specific AZ for any duration with no long-term commitment. (CertSafari.)"),
    Q("Which Reserved Instance payment option gives the LARGEST discount?",
      ["No Upfront", "Partial Upfront", "All Upfront", "Monthly"], 2,
      "Paying all upfront gives the highest discount; no upfront gives the smallest."),
    Q("Which Reserved Instance type allows you to change instance family, OS or tenancy during the term?",
      ["Standard RI", "Convertible RI", "Scheduled RI", "Spot RI"], 1,
      "Convertible RIs (up to 66% off) can be exchanged for different configurations; Standard RIs (up to 72%) cannot change family."),
    Q("What does the 'T' family (e.g. t3.micro) offer?",
      ["Dedicated GPUs", "Burstable performance using CPU credits", "Large local NVMe storage", "Terabytes of memory"], 1,
      "T instances provide baseline CPU with the ability to burst using accumulated CPU credits – ideal for low/variable usage."),
    Q("Which is the BEST cost-optimised combination for a workload with steady baseline, daily spikes and nightly interruptible batch jobs?",
      ["All On-Demand", "Reserved/Savings Plans for baseline, On-Demand for spikes, Spot for batch", "All Spot", "Dedicated Hosts for everything"], 1,
      "Match each workload pattern to the cheapest suitable purchasing option."),
  ]
});

/* ---------------- MODULE 8 ---------------- */
MODULES.push({
  id: 8,
  title: "AWS Elastic Beanstalk & Introduction to Serverless",
  short: "Applications, environments, tiers, platforms, AWS Lambda",
  theory: `
<h3>AWS Elastic Beanstalk (PaaS)</h3>
<p>Upload your code and Elastic Beanstalk automatically handles <b>capacity provisioning, load balancing, Auto Scaling and health monitoring</b>. You keep full control of the underlying AWS resources (EC2, ELB, ASG…). <b>No additional charge</b> – you pay only for the resources it creates.</p>
<table>
<tr><th>Concept</th><th>Meaning</th></tr>
<tr><td><b>Application</b></td><td>Logical collection of Elastic Beanstalk components (environments, versions, configurations) – like a folder.</td></tr>
<tr><td><b>Application version</b></td><td>A specific, labelled iteration of deployable code (points to a source bundle in <b>S3</b>).</td></tr>
<tr><td><b>Environment</b></td><td>Collection of AWS resources running <b>one</b> application version (e.g. <i>prod</i>, <i>test</i>).</td></tr>
<tr><td><b>Environment tier</b></td><td><b>Web server tier</b> – serves HTTP(S) requests via Elastic Load Balancer + Auto Scaling group.<br><b>Worker tier</b> – runs background jobs pulled from an <b>Amazon SQS</b> queue (sqsd daemon).</td></tr>
<tr><td><b>Platform</b></td><td>OS + language runtime + web/app server + Beanstalk components. Supported: Java, .NET, Node.js, PHP, Python, Ruby, Go, Docker, Tomcat.</td></tr>
<tr><td><b>Environment configuration / saved configuration</b></td><td>Settings that define how the environment and its resources behave; can be saved as templates.</td></tr>
</table>
<p>Deployment policies: <i>All at once, Rolling, Rolling with additional batch, Immutable, Traffic splitting</i>. <b>Blue/green</b>: clone environment and <b>swap environment URLs (CNAME swap)</b>.</p>

<h3>Serverless computing</h3>
<ul>
<li>No servers to provision or manage.</li>
<li>Scales automatically with usage.</li>
<li>Pay for value – never pay for idle.</li>
<li>Built-in availability and fault tolerance.</li>
</ul>
<p>Serverless AWS services: <b>Lambda</b>, Fargate, API Gateway, DynamoDB, S3, SQS, SNS, EventBridge, Step Functions. (EC2 is <b>not</b> serverless.)</p>

<h3>AWS Lambda</h3>
<ul>
<li>Runs code (a <b>function</b>) in response to <b>events/triggers</b>: S3 uploads, DynamoDB streams, API Gateway HTTP requests, SQS, SNS, EventBridge schedules…</li>
<li>Languages: Python, Node.js, Java, C#/.NET, Go, Ruby, PowerShell, custom runtimes, container images.</li>
<li>Memory <b>128 MB – 10,240 MB</b>; CPU allocated in proportion. Max timeout <b>15 minutes</b>. <code>/tmp</code> up to 10 GB.</li>
<li>Billing: <b>number of requests + duration (ms) × memory</b>. Free tier: 1M requests & 400,000 GB-s per month.</li>
<li>Permissions via an <b>execution role</b> (IAM).</li>
</ul>
<div class="callout">Classic example: a photo is uploaded to S3 → S3 event triggers Lambda → Lambda creates a thumbnail and stores it in another bucket.</div>`,
  qs: [
    Q("What does AWS Elastic Beanstalk do?",
      ["Stores objects", "Automatically handles deployment, capacity provisioning, load balancing, auto scaling and health monitoring for your uploaded code", "Provides a managed relational database", "Delivers content via edge locations"], 1,
      "You upload code and Elastic Beanstalk takes care of the infrastructure details while you retain control."),
    Q("How is AWS Elastic Beanstalk priced?",
      ["Per application per month", "There is no additional charge; you pay only for the underlying AWS resources", "Per deployment", "A fixed annual licence"], 1,
      "Elastic Beanstalk itself is free; you pay for EC2, ELB, S3 and other resources it provisions."),
    Q("In Elastic Beanstalk, what is an 'application'?",
      ["A single EC2 instance", "A logical collection of components including environments, versions and environment configurations", "An SQS queue", "A Docker image"], 1,
      "An application is conceptually like a folder containing its versions and environments."),
    Q("In Elastic Beanstalk, an 'application version' is:",
      ["A running fleet of EC2 instances", "A specific labelled iteration of deployable code, stored as a source bundle in Amazon S3", "A load balancer", "The platform OS version"], 1,
      "Each application version points to an S3 object containing the deployable code (e.g. a ZIP or WAR file)."),
    Q("An Elastic Beanstalk 'environment' is:",
      ["A collection of AWS resources running one application version", "A Region", "An IAM role", "A CloudFormation stack template only"], 0,
      "Each environment runs only one application version at a time, though you can have many environments."),
    Q("Which Elastic Beanstalk environment tier handles HTTP(S) requests from users?",
      ["Worker tier", "Web server tier", "Database tier", "Cache tier"], 1,
      "The web server tier uses an Elastic Load Balancer and Auto Scaling group to serve web requests."),
    Q("Which Elastic Beanstalk tier processes long-running background tasks from a queue?",
      ["Web server tier", "Worker tier using Amazon SQS", "Edge tier", "Lambda tier"], 1,
      "Worker environments pull messages from an SQS queue (via the sqsd daemon) and process them in the background."),
    Q("What is an Elastic Beanstalk 'platform'?",
      ["An AWS Region", "A combination of OS, programming language runtime, web/application server and Beanstalk components", "A pricing plan", "A VPC"], 1,
      "Platforms include Java, .NET, Node.js, PHP, Python, Ruby, Go, Docker and Tomcat."),
    Q("How do you perform a blue/green deployment with Elastic Beanstalk?",
      ["Delete the old environment first", "Deploy to a cloned environment, then swap environment URLs (CNAME swap)", "Use Spot Instances", "Change the Region"], 1,
      "Swapping environment URLs redirects traffic instantly from the old (blue) to the new (green) environment."),
    Q("Which is a characteristic of serverless computing?",
      ["You patch the operating system", "You pay for idle capacity", "No server management and automatic scaling, paying only for usage", "You must choose an instance type"], 2,
      "Serverless: no servers to manage, automatic scaling, pay for value, built-in high availability."),
    Q("What is the maximum execution time (timeout) of an AWS Lambda function?",
      ["5 minutes", "15 minutes", "1 hour", "24 hours"], 1,
      "Lambda functions can run for up to 15 minutes (900 seconds) per invocation."),
    Q("How is AWS Lambda billed?",
      ["Per hour the function is deployed", "By number of requests and execution duration (based on memory allocated)", "By instance type", "A flat monthly fee"], 1,
      "Charges are per request and per GB-second of compute time, measured in milliseconds."),
    Q("A thumbnail must be generated automatically whenever an image is uploaded to an S3 bucket. What is the MOST suitable serverless solution?",
      ["Run a cron job on an EC2 instance", "Configure an S3 event notification to trigger an AWS Lambda function", "Use Amazon EBS snapshots", "Use AWS Storage Gateway"], 1,
      "Lambda is event-driven; S3 events are a classic trigger."),
    Q("Which workload is NOT a good fit for AWS Lambda?",
      ["Processing S3 uploads", "Backend for a REST API via API Gateway", "A single 4-hour video encoding job", "Scheduled clean-up every night"], 2,
      "Lambda's 15-minute maximum makes multi-hour jobs unsuitable; use EC2, Batch or ECS instead."),
    Q("Which of the following is NOT a serverless service?",
      ["AWS Lambda", "AWS Fargate", "Amazon DynamoDB", "Amazon EC2"], 3,
      "With EC2 you provision and manage servers (IaaS)."),
    Q("How do you give a Lambda function more CPU power?",
      ["Choose a larger instance type", "Increase its memory allocation (CPU scales proportionally)", "Enable Auto Scaling", "Add an EBS volume"], 1,
      "Lambda allocates CPU in proportion to configured memory (128 MB – 10,240 MB)."),
  ]
});

/* ---------------- MODULE 9 ---------------- */
MODULES.push({
  id: 9,
  title: "Amazon EBS & AWS Backup",
  short: "Volume types, snapshots, encryption, backup plans & vaults",
  theory: `
<h3>Amazon EBS (Elastic Block Store)</h3>
<ul>
<li><b>Persistent block storage</b> volumes for EC2 – like a virtual hard disk. Data persists independently of the instance.</li>
<li>An EBS volume lives in <b>one Availability Zone</b> and attaches to instances <b>in the same AZ</b>; automatically replicated within that AZ.</li>
<li>Normally attached to one instance at a time (io1/io2 support <b>Multi-Attach</b>).</li>
<li><b>Elastic Volumes</b> – change size, type, IOPS while in use. Pay for provisioned GB (and IOPS/throughput where applicable).</li>
<li><b>Instance store</b> is different: physically attached, very fast, but <b>ephemeral</b> (lost on stop/terminate).</li>
</ul>

<h3>Volume types</h3>
<table>
<tr><th>Type</th><th>Class</th><th>Key facts</th><th>Use case</th></tr>
<tr><td><b>gp3</b></td><td>General Purpose SSD</td><td>Baseline <b>3,000 IOPS & 125 MiB/s</b> at any size; IOPS & throughput provisioned <b>independently of size</b>; ~20% cheaper per GB than gp2</td><td>Boot volumes, dev/test, most apps</td></tr>
<tr><td>gp2</td><td>General Purpose SSD (older)</td><td>IOPS tied to size (3 IOPS/GiB, burst)</td><td>Legacy</td></tr>
<tr><td><b>io2 Block Express</b> / io1</td><td>Provisioned IOPS SSD</td><td>Highest performance, sub-ms latency; io2 durability 99.999%; Multi-Attach</td><td>Mission-critical, I/O-intensive databases (SAP HANA, Oracle)</td></tr>
<tr><td><b>st1</b></td><td>Throughput Optimized HDD</td><td>Low cost, high throughput; <b>cannot be boot volume</b></td><td>Big data, data warehouses, log processing, streaming</td></tr>
<tr><td><b>sc1</b></td><td>Cold HDD</td><td><b>Lowest cost</b>; <b>cannot be boot volume</b></td><td>Infrequently accessed cold data</td></tr>
</table>

<h3>Snapshots</h3>
<ul>
<li><b>Point-in-time, incremental</b> backups stored in Amazon S3 (managed by AWS – not visible in your buckets).</li>
<li>Create a volume from a snapshot in <b>any AZ</b> of the Region; <b>copy snapshots across Regions</b>/accounts.</li>
<li><b>Create an AMI from a snapshot</b> of a root volume (Actions → <i>Create image from snapshot</i>) – used to launch identical instances.</li>
<li>Automate with <b>Amazon Data Lifecycle Manager</b> or AWS Backup. Extras: Recycle Bin, snapshot Archive tier, Fast Snapshot Restore.</li>
<li>Taking snapshots is the <b>customer's</b> responsibility.</li>
</ul>

<h3>EBS encryption</h3>
<ul>
<li>Uses <b>AWS KMS</b> keys (AES-256). Encrypts data <b>at rest</b>, data <b>in transit</b> between instance and volume, all <b>snapshots</b> and volumes created from them. No noticeable performance impact.</li>
<li>Can enable <b>encryption by default</b> per Region.</li>
<li>To encrypt an existing unencrypted volume: <b>snapshot → copy snapshot with encryption → create new volume</b> (or launch from encrypted AMI).</li>
</ul>

<h3>AWS Backup</h3>
<p>Fully managed, <b>centralised, policy-based</b> backup service across AWS services: EC2, EBS, RDS, Aurora, DynamoDB, EFS, FSx, S3, Storage Gateway volumes, DocumentDB, Neptune…</p>
<table>
<tr><td><b>Backup plan</b></td><td>Policy defining <b>when and how</b> to back up: backup rules with frequency/schedule, backup window, lifecycle (move to cold storage), retention, copy to another Region/account.</td></tr>
<tr><td><b>Resource assignment</b></td><td>Choose resources by <b>tags</b> or resource IDs.</td></tr>
<tr><td><b>Backup vault</b></td><td>Container that stores and organises <b>recovery points</b> (backups), encrypted with a KMS key. <b>Vault Lock</b> = WORM protection against deletion.</td></tr>
<tr><td><b>Recovery point</b></td><td>A backup of a resource at a point in time – used to restore.</td></tr>
</table>
<p>Also: cross-Region and cross-account backup (with AWS Organizations), Backup Audit Manager for compliance reports.</p>`,
  qs: [
    Q("What type of storage does Amazon EBS provide?",
      ["Object storage", "Block storage volumes for EC2 instances", "Shared file storage over NFS", "Archive tape storage"], 1,
      "EBS provides persistent block-level storage volumes for use with EC2 instances."),
    Q("An EBS volume in us-east-1a needs to be attached to an instance. Where must the instance be?",
      ["In any Region", "In the same Availability Zone (us-east-1a)", "In any AZ in us-east-1", "In an edge location"], 1,
      "EBS volumes are AZ-scoped and can only be attached to instances in the same AZ."),
    Q("Which statement about gp3 volumes is TRUE?",
      ["IOPS scale only with volume size", "They provide a baseline of 3,000 IOPS and 125 MiB/s regardless of size, and you can provision more independently", "They are HDD-based", "They cannot be used as boot volumes"], 1,
      "gp3 decouples performance from capacity – a key improvement over gp2."),
    Q("A mission-critical database needs sustained very high IOPS and sub-millisecond latency. Which EBS volume type?",
      ["sc1", "st1", "gp2", "io2 Block Express"], 3,
      "Provisioned IOPS SSD (io2 Block Express) is designed for the most demanding I/O-intensive workloads."),
    Q("A log-processing and big-data workload needs low-cost, high-throughput sequential access to frequently accessed data. Which volume?",
      ["st1 (Throughput Optimized HDD)", "sc1 (Cold HDD)", "io2", "gp3"], 0,
      "st1 is optimised for throughput-intensive workloads like big data, data warehouses and log processing."),
    Q("Which EBS volume type is the LOWEST cost option for infrequently accessed data?",
      ["gp3", "io1", "st1", "sc1"], 3,
      "sc1 Cold HDD offers the lowest cost per GB for cold data."),
    Q("Choose TWO EBS volume types that CANNOT be used as boot volumes.",
      ["gp3", "io2", "st1", "sc1", "gp2"], [2, 3],
      "HDD volumes (st1 and sc1) cannot be boot volumes; SSD types can."),
    Q("Which statement about EBS snapshots is TRUE?",
      ["They are full copies every time", "They are point-in-time, incremental backups stored in Amazon S3", "They are stored on the instance store", "They cannot be copied to another Region"], 1,
      "Only blocks changed since the last snapshot are saved; snapshots are stored durably in S3 and can be copied across Regions."),
    Q("How do you move an EBS volume's data from one AZ to another?",
      ["Detach and reattach to an instance in the other AZ", "Create a snapshot, then create a new volume from it in the target AZ", "Change the volume's AZ setting", "Use CloudFront"], 1,
      "Snapshots are Regional, so you can restore a volume from them in any AZ of the Region."),
    Q("You want to launch new instances that are identical to an existing instance's root volume. Which is a valid approach?",
      ["Create an AMI from a snapshot of the root volume", "Copy the instance store", "Use S3 versioning", "Change the instance type"], 0,
      "You can register an AMI from an EBS snapshot of a root volume and launch instances from it."),
    Q("How do you encrypt an existing UNENCRYPTED EBS volume?",
      ["Tick 'encrypt' on the existing volume", "Create a snapshot, copy the snapshot with encryption enabled, then create a new volume from it", "Encryption is impossible after creation and there is no workaround", "Detach and reattach the volume"], 1,
      "You cannot directly encrypt an existing volume; use the snapshot-copy-restore method."),
    Q("Which service provides the keys used for EBS encryption?",
      ["AWS Certificate Manager", "AWS KMS", "AWS IAM", "Amazon Macie"], 1,
      "EBS encryption uses AWS KMS keys (AWS managed or customer managed)."),
    Q("Under the Shared Responsibility Model, what must the customer do to protect EBS data against loss?",
      ["Nothing – AWS backs up all volumes automatically", "Create EBS snapshots (backups)", "Replace failed disks", "Replicate volumes across AZs manually"], 1,
      "EBS replicates within an AZ, but backups (snapshots) are the customer's responsibility. (Adapted from Whizlabs.)"),
    Q("What is AWS Backup?",
      ["A tape library", "A fully managed, centralised, policy-based service to automate backups across many AWS services", "An EC2 instance type", "A replacement for S3"], 1,
      "AWS Backup centralises and automates data protection across EC2, EBS, RDS, DynamoDB, EFS, FSx, S3 and more."),
    Q("In AWS Backup, what defines WHEN and HOW resources are backed up (frequency, window, retention, lifecycle)?",
      ["Backup vault", "Backup plan", "Recovery point", "Snapshot"], 1,
      "A backup plan contains backup rules specifying schedule, window, lifecycle, retention and copy actions."),
    Q("In AWS Backup, what is a backup vault?",
      ["A physical safe", "A container that stores and organises recovery points, encrypted with a KMS key", "An S3 bucket you manage", "A type of EBS volume"], 1,
      "Backup vaults hold your recovery points; Vault Lock adds WORM protection."),
    Q("How can you assign resources to an AWS Backup plan so that new resources are protected automatically?",
      ["Using tags", "Using Region names", "Using instance types", "It is not possible"], 0,
      "Tag-based resource assignment automatically includes any resource with the matching tag."),
    Q("Which service is specifically designed to automate the creation, retention and deletion of EBS snapshots?",
      ["Amazon Data Lifecycle Manager", "AWS Config", "Amazon Inspector", "AWS Artifact"], 0,
      "Data Lifecycle Manager (DLM) automates EBS snapshot and AMI lifecycle with policies."),
  ]
});

/* ---------------- MODULE 10 ---------------- */
MODULES.push({
  id: 10,
  title: "Amazon S3 & Storage Classes",
  short: "Buckets, versioning, policies, encryption, lifecycle, classes",
  theory: `
<h3>Amazon S3 basics</h3>
<ul>
<li><b>Object storage</b>: data stored as <b>objects</b> (data + metadata + key) inside <b>buckets</b>.</li>
<li>Bucket names are <b>globally unique</b>; each bucket is created in a <b>Region</b>.</li>
<li>Unlimited total storage; single object up to <b>5 TB</b> (single PUT up to 5 GB – use <b>multipart upload</b> for large files, recommended &gt;100 MB).</li>
<li>Durability <b>99.999999999% (11 nines)</b>; strong read-after-write consistency.</li>
<li>Uses: backup, data lakes, static website hosting, media, logs. Data transfer <b>in</b> to S3 is free.</li>
</ul>

<h3>Versioning</h3>
<ul>
<li>Keeps multiple versions of an object – protects against accidental overwrite and deletion.</li>
<li>Bucket states: <b>unversioned → enabled → suspended</b> (once enabled it can never return to unversioned).</li>
<li>Deleting an object adds a <b>delete marker</b>; older versions can be restored. Optional <b>MFA Delete</b>.</li>
<li>Required for <b>replication</b> (Cross-Region / Same-Region Replication).</li>
</ul>

<h3>Access control</h3>
<ul>
<li><b>Bucket policy</b> – JSON <b>resource-based</b> policy (Effect, Principal, Action, Resource, Condition) on the bucket.</li>
<li><b>IAM policies</b> – identity-based. ACLs are legacy and disabled by default (Object Ownership = bucket owner enforced).</li>
<li><b>Block Public Access</b> – 4 settings at account and bucket level; <b>enabled by default</b> for new buckets; overrides any policy/ACL that would grant public access.</li>
</ul>

<h3>Encryption</h3>
<ul>
<li>Since Jan 2023 all new objects are encrypted by default with <b>SSE-S3</b> (S3-managed keys, AES-256).</li>
<li><b>SSE-KMS</b> – AWS KMS keys, key-usage audit in CloudTrail; <b>DSSE-KMS</b> dual-layer; <b>SSE-C</b> customer-provided keys; <b>client-side</b> encryption.</li>
<li>In transit: HTTPS/TLS.</li>
</ul>

<h3>Lifecycle rules</h3>
<p><b>Transition actions</b> move objects to cheaper classes after N days; <b>expiration actions</b> delete objects (or old versions) after N days. E.g. Standard → Standard-IA (30 d) → Glacier Flexible Retrieval (90 d) → delete (365 d).</p>

<h3>Storage classes</h3>
<table>
<tr><th>Class</th><th>AZs</th><th>Min duration</th><th>Use</th></tr>
<tr><td><b>S3 Standard</b> (default)</td><td>≥3</td><td>–</td><td>Frequently accessed data, ms access</td></tr>
<tr><td><b>S3 Intelligent-Tiering</b></td><td>≥3</td><td>–</td><td><b>Unknown/changing access patterns</b>; auto-moves between tiers; small monitoring fee per object, no retrieval fees</td></tr>
<tr><td><b>S3 Standard-IA</b></td><td>≥3</td><td>30 days</td><td>Infrequent but rapid access; retrieval fee</td></tr>
<tr><td><b>S3 One Zone-IA</b></td><td><b>1</b></td><td>30 days</td><td>Infrequent, <b>re-creatable</b> data; ~20% cheaper than Standard-IA</td></tr>
<tr><td><b>S3 Glacier Instant Retrieval</b></td><td>≥3</td><td>90 days</td><td>Archive accessed ~once a quarter, needs <b>milliseconds</b> retrieval</td></tr>
<tr><td><b>S3 Glacier Flexible Retrieval</b></td><td>≥3</td><td>90 days</td><td>Archive; minutes to hours retrieval</td></tr>
<tr><td><b>S3 Glacier Deep Archive</b></td><td>≥3</td><td>180 days</td><td><b>Lowest cost</b>; 12–48 h retrieval; 7–10 yr compliance retention</td></tr>
<tr><td>S3 Express One Zone</td><td>1</td><td>–</td><td>Single-digit ms latency, high-performance (directory buckets)</td></tr>
</table>
<p>Other features: Static website hosting, <b>Transfer Acceleration</b> (uses edge locations for fast long-distance uploads), Replication, Event notifications, Object Lock.</p>`,
  qs: [
    Q("What type of storage is Amazon S3?",
      ["Block storage", "Object storage", "File storage (NFS)", "Instance store"], 1,
      "S3 stores data as objects in buckets, accessed via APIs/HTTP."),
    Q("Which statement about S3 bucket names is TRUE?",
      ["They must be unique only within your account", "They must be globally unique across all AWS accounts", "They can contain uppercase letters and spaces", "They are unique per Availability Zone"], 1,
      "Bucket names share a global namespace, though the bucket itself resides in one Region."),
    Q("What is the maximum size of a single object in Amazon S3?",
      ["5 GB", "160 GB", "5 TB", "Unlimited"], 2,
      "Objects can be up to 5 TB. A single PUT is limited to 5 GB – use multipart upload for larger objects."),
    Q("What durability is Amazon S3 Standard designed for?",
      ["99.9%", "99.99%", "99.999999999% (11 nines)", "100%"], 2,
      "S3 is designed for 11 nines of durability by storing data redundantly across multiple AZs."),
    Q("Which S3 feature protects against accidental overwrites and deletions by keeping multiple variants of an object?",
      ["Lifecycle rules", "Versioning", "Transfer Acceleration", "Static website hosting"], 1,
      "Versioning preserves, retrieves and restores every version of every object."),
    Q("After versioning is enabled on a bucket, which states can it move to?",
      ["Only back to unversioned", "Only suspended", "Disabled permanently", "Deleted"], 1,
      "Once enabled, versioning can only be suspended – never returned to the unversioned state."),
    Q("What happens when you delete an object (without specifying a version ID) in a versioning-enabled bucket?",
      ["All versions are permanently deleted", "S3 inserts a delete marker and keeps previous versions", "The bucket is deleted", "Versioning is suspended"], 1,
      "A delete marker becomes the current version; you can remove the marker to restore the object."),
    Q("What is an S3 bucket policy?",
      ["An IAM user group", "A JSON resource-based policy attached to a bucket that grants or denies access", "A lifecycle configuration", "A storage class"], 1,
      "Bucket policies use JSON with Effect, Principal, Action, Resource and Condition elements."),
    Q("Which S3 feature, enabled by default on new buckets, overrides policies or ACLs that would grant public access?",
      ["S3 Object Lock", "S3 Block Public Access", "S3 Versioning", "S3 Inventory"], 1,
      "Block Public Access settings can be applied at account and bucket level to prevent public exposure."),
    Q("Which encryption is applied by default to all new objects uploaded to S3?",
      ["No encryption", "SSE-S3 (S3-managed keys)", "SSE-C", "Client-side encryption"], 1,
      "Since January 2023, S3 automatically applies SSE-S3 to all new object uploads at no extra cost."),
    Q("A company needs S3 encryption with an audit trail of key usage and control over key permissions. Which option?",
      ["SSE-S3", "SSE-KMS", "No encryption", "S3 Transfer Acceleration"], 1,
      "SSE-KMS uses AWS KMS keys; every key use is logged in AWS CloudTrail."),
    Q("Which S3 feature automatically moves objects to cheaper storage classes or deletes them after a set number of days?",
      ["Lifecycle rules", "Replication", "Bucket policies", "Event notifications"], 0,
      "Lifecycle configurations contain transition actions and expiration actions."),
    Q("Data has unknown or changing access patterns and the company wants automatic cost savings without retrieval fees. Which class?",
      ["S3 Standard", "S3 Intelligent-Tiering", "S3 One Zone-IA", "S3 Glacier Deep Archive"], 1,
      "Intelligent-Tiering monitors access and moves objects between tiers automatically for a small monitoring fee."),
    Q("Infrequently accessed data must be retrieved within milliseconds when needed and must survive the loss of an AZ. Which class is MOST cost-effective?",
      ["S3 Standard-IA", "S3 One Zone-IA", "S3 Glacier Flexible Retrieval", "S3 Standard"], 0,
      "Standard-IA stores data across ≥3 AZs with lower storage cost and a retrieval fee."),
    Q("Which class is MOST cost-effective for infrequently accessed data that can easily be re-created if an AZ is lost?",
      ["S3 Standard", "S3 Standard-IA", "S3 One Zone-IA", "S3 Intelligent-Tiering"], 2,
      "One Zone-IA stores data in a single AZ at ~20% less than Standard-IA – fine for re-creatable data such as thumbnails."),
    Q("Medical images are accessed about once a quarter but must be available in milliseconds. Which class is MOST cost-effective?",
      ["S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "S3 Standard", "S3 Glacier Flexible Retrieval"], 0,
      "Glacier Instant Retrieval is the lowest-cost storage for long-lived, rarely accessed data that needs ms retrieval."),
    Q("If you upload an object without specifying a storage class, which class is used?",
      ["S3 Intelligent-Tiering", "S3 Standard", "S3 Standard-IA", "S3 Glacier"], 1,
      "S3 Standard is the default storage class. (CertSafari.)"),
    Q("What must be enabled on BOTH source and destination buckets to use S3 Cross-Region Replication?",
      ["Static website hosting", "Versioning", "Transfer Acceleration", "Requester Pays"], 1,
      "Replication requires versioning on both source and destination buckets."),
    Q("Users around the world upload large files to a single S3 bucket and need faster long-distance transfers. Which feature?",
      ["S3 Transfer Acceleration", "S3 Lifecycle", "S3 Versioning", "S3 One Zone-IA"], 0,
      "Transfer Acceleration routes uploads through CloudFront edge locations over the AWS backbone. (Whizlabs.)"),
    Q("Choose TWO S3-related costs that a customer is charged for.",
      ["Uploading (transferring) data into S3 from the internet", "Lifecycle transition requests", "Transferring data from S3 to CloudFront", "Transfer from S3 to EC2 in the same Region", "Transfer from S3 in us-east-1 to EC2 in us-west-1"], [1, 4],
      "Data in is free, S3→CloudFront is free and same-Region S3→EC2 is free; lifecycle transition requests and cross-Region transfer are charged. (Educative/Whizlabs.)"),
  ]
});

/* ---------------- MODULE 11 ---------------- */
MODULES.push({
  id: 11,
  title: "S3 Glacier, Amazon EFS & AWS Storage Gateway",
  short: "Glacier retrieval, EFS, FSx, Storage Gateway types, DataSync",
  theory: `
<h3>S3 Glacier storage classes & retrieval</h3>
<table>
<tr><th>Class</th><th>Retrieval options</th><th>Min duration</th></tr>
<tr><td><b>Glacier Instant Retrieval</b></td><td>Milliseconds</td><td>90 days</td></tr>
<tr><td><b>Glacier Flexible Retrieval</b> (formerly S3 Glacier)</td><td><b>Expedited 1–5 min</b> · <b>Standard 3–5 h</b> · <b>Bulk 5–12 h (free)</b></td><td>90 days</td></tr>
<tr><td><b>Glacier Deep Archive</b></td><td><b>Standard within 12 h</b> · <b>Bulk within 48 h</b></td><td>180 days</td></tr>
</table>
<ul>
<li>Restoring an archived object creates a <b>temporary copy</b> for the number of days you specify.</li>
<li>Legacy Glacier API uses <b>vaults</b> and <b>archives</b>; <b>Vault Lock</b> enforces compliance (WORM) policies.</li>
<li>Use cases: long-term backup, regulatory archives, replacing tape libraries, media archives.</li>
</ul>

<h3>Amazon EFS (Elastic File System)</h3>
<ul>
<li>Fully managed, <b>elastic NFS</b> (NFSv4.1) file system for <b>Linux</b> – grows and shrinks automatically; pay for what you use.</li>
<li><b>Shared</b>: thousands of EC2 instances (and containers, Lambda, on-prem) can mount it <b>concurrently across multiple AZs</b> via <b>mount targets</b> in each AZ.</li>
<li>Regional (multi-AZ) or One Zone file systems. Storage classes: Standard, Infrequent Access, Archive with <b>lifecycle management</b>.</li>
<li>Demo (EFS console): <i>Create file system → choose VPC → mount targets/SG (NFS port 2049) → mount on EC2</i> with <code>sudo mount -t efs fs-xxxx:/ /mnt/efs</code>.</li>
</ul>
<div class="callout"><b>EBS vs EFS vs S3</b> – EBS = <b>block</b>, one instance, one AZ · EFS = <b>file</b>, many instances, multi-AZ · S3 = <b>object</b>, accessed over HTTP/API, unlimited.</div>

<h3>Amazon FSx – managed third-party file systems</h3>
<table>
<tr><td><b>FSx for Windows File Server</b></td><td>SMB, NTFS, Active Directory integration – Windows shares</td></tr>
<tr><td><b>FSx for Lustre</b></td><td>High-performance file system for HPC, ML, video processing; integrates with S3</td></tr>
<tr><td><b>FSx for NetApp ONTAP</b></td><td>Multi-protocol NFS, SMB, iSCSI; enterprise NAS migration</td></tr>
<tr><td><b>FSx for OpenZFS</b></td><td>NFS; migrate ZFS/Linux file servers</td></tr>
</table>

<h3>AWS Storage Gateway (hybrid storage)</h3>
<p>Gives on-premises applications access to virtually unlimited cloud storage, with a <b>local cache</b> for low latency. Deployed as a VM (VMware ESXi, Hyper-V, KVM), hardware appliance, or EC2.</p>
<table>
<tr><th>Type</th><th>Protocol</th><th>Stores data in</th></tr>
<tr><td><b>S3 File Gateway</b></td><td>NFS / SMB</td><td>Files as objects in <b>Amazon S3</b></td></tr>
<tr><td><b>FSx File Gateway</b></td><td>SMB</td><td>Amazon FSx for Windows File Server (low-latency on-prem access). <i>Note: no longer offered to new customers since Oct 2024.</i></td></tr>
<tr><td><b>Volume Gateway</b></td><td>iSCSI block</td><td><b>Cached volumes</b> – primary data in S3, hot data cached locally. <b>Stored volumes</b> – full dataset on-prem, asynchronous backups to S3 as EBS snapshots.</td></tr>
<tr><td><b>Tape Gateway</b></td><td>iSCSI VTL</td><td>Virtual tapes in S3, archived to <b>Glacier Flexible Retrieval / Deep Archive</b> – replaces physical tape backups with existing backup software.</td></tr>
</table>

<h3>AWS DataSync</h3>
<ul>
<li><b>Online</b> data transfer service that automates and accelerates moving data between on-premises storage (NFS, SMB, HDFS, object storage) and AWS (S3, EFS, FSx), or between AWS storage services.</li>
<li>Uses an <b>agent</b> on-prem; encryption in transit, data-integrity validation, scheduling, bandwidth throttling; up to 10× faster than open-source tools. Pay per GB transferred.</li>
<li>For <b>offline</b> petabyte-scale transfers with limited bandwidth → AWS Snow Family.</li>
</ul>

<h3>Module 7 knowledge check – quick recap</h3>
<p>Block → EBS · Ephemeral block → instance store · File (Linux, shared) → EFS · File (Windows) → FSx for Windows · Object → S3 · Archive → Glacier classes · Hybrid → Storage Gateway · Migrate online → DataSync.</p>`,
  qs: [
    Q("Which S3 Glacier Flexible Retrieval option returns data in 1–5 minutes?",
      ["Bulk", "Standard", "Expedited", "Instant"], 2,
      "Expedited retrievals typically complete in 1–5 minutes; Standard takes 3–5 hours; Bulk 5–12 hours."),
    Q("What is the typical retrieval time for a STANDARD retrieval from S3 Glacier Flexible Retrieval?",
      ["Milliseconds", "1–5 minutes", "3–5 hours", "48 hours"], 2,
      "Standard retrievals from Glacier Flexible Retrieval typically complete within 3–5 hours."),
    Q("A company must keep compliance records for 10 years at the lowest possible cost and can wait 12–48 hours to retrieve them. Which class?",
      ["S3 Standard-IA", "S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "S3 One Zone-IA"], 2,
      "Deep Archive is the lowest-cost class; Standard retrieval within 12 h, Bulk within 48 h. (Whizlabs.)"),
    Q("What happens when you restore an object from S3 Glacier Flexible Retrieval?",
      ["The object permanently moves back to S3 Standard", "A temporary copy is made available for the number of days you specify", "The object is deleted from Glacier", "It is emailed to you"], 1,
      "Restores create a temporary copy; the archived object stays in its Glacier class."),
    Q("Which feature lets you enforce a write-once-read-many (WORM) compliance policy on a Glacier vault?",
      ["Vault Lock", "MFA Delete", "Lifecycle rules", "Transfer Acceleration"], 0,
      "Glacier Vault Lock deploys and locks compliance controls such as WORM that cannot be changed once locked."),
    Q("What is Amazon EFS?",
      ["Block storage for one EC2 instance", "A fully managed, elastic NFS file system that many Linux instances can share across AZs", "An object store", "A tape archive"], 1,
      "EFS provides scalable, shared file storage that grows and shrinks automatically."),
    Q("Several EC2 instances in different Availability Zones must read and write the same files simultaneously. Which service fits BEST?",
      ["Amazon EBS gp3", "Amazon EFS", "Instance store", "S3 Glacier Deep Archive"], 1,
      "EFS supports concurrent access from thousands of instances across multiple AZs; EBS is single-AZ and usually single-instance."),
    Q("Which protocol does Amazon EFS use?",
      ["SMB", "iSCSI", "NFS (v4)", "FTP"], 2,
      "EFS uses NFSv4.0/4.1 and is intended for Linux workloads (port 2049)."),
    Q("Which EFS feature automatically moves files not accessed recently to a lower-cost storage class?",
      ["EFS lifecycle management", "EFS replication", "Mount targets", "Provisioned throughput"], 0,
      "Lifecycle management transitions files to EFS Infrequent Access or Archive based on a policy."),
    Q("A company needs fully managed Windows file shares using SMB with Active Directory integration. Which service?",
      ["Amazon EFS", "Amazon FSx for Windows File Server", "Amazon FSx for Lustre", "Amazon S3"], 1,
      "FSx for Windows File Server provides native Windows file system features (SMB, NTFS, AD)."),
    Q("Which FSx option is designed for high-performance computing and machine learning workloads and integrates with Amazon S3?",
      ["FSx for Windows File Server", "FSx for Lustre", "FSx for OpenZFS", "FSx for NetApp ONTAP"], 1,
      "Lustre is a high-performance parallel file system often linked to an S3 bucket for HPC/ML."),
    Q("What is the purpose of AWS Storage Gateway?",
      ["To migrate databases", "To give on-premises applications hybrid access to virtually unlimited AWS cloud storage", "To deliver content via CDN", "To create EC2 instances"], 1,
      "Storage Gateway is a hybrid cloud storage service connecting on-prem environments to AWS storage. (CertSafari.)"),
    Q("On-premises applications need to store files via NFS/SMB, with the files saved as objects in Amazon S3. Which gateway?",
      ["Tape Gateway", "Volume Gateway", "S3 File Gateway", "FSx File Gateway"], 2,
      "S3 File Gateway presents a file interface and stores files as native S3 objects, with a local cache."),
    Q("A company wants iSCSI block volumes where the ENTIRE dataset stays on-premises for low latency, with asynchronous backups to AWS. Which option?",
      ["Volume Gateway – cached volumes", "Volume Gateway – stored volumes", "S3 File Gateway", "Tape Gateway"], 1,
      "Stored volumes keep all data locally and asynchronously back up point-in-time snapshots to S3. Cached volumes keep primary data in S3. (CertSafari.)"),
    Q("Which Storage Gateway type replaces physical tape backups while keeping existing backup software, archiving to S3 Glacier?",
      ["Tape Gateway", "Volume Gateway", "S3 File Gateway", "AWS DataSync"], 0,
      "Tape Gateway presents a virtual tape library (VTL) and can archive tapes to Glacier Flexible Retrieval or Deep Archive."),
    Q("Which gateway provides low-latency on-premises access to Amazon FSx for Windows File Server shares?",
      ["S3 File Gateway", "FSx File Gateway", "Tape Gateway", "Volume Gateway"], 1,
      "FSx File Gateway caches frequently used data locally for FSx for Windows File Server (no longer offered to new customers since 2024)."),
    Q("A company must migrate 50 TB from an on-premises NFS server to Amazon EFS over the network, with automatic encryption and data-integrity checks. Which service?",
      ["AWS DataSync", "AWS Snowball Edge", "Amazon CloudFront", "S3 Transfer Acceleration"], 0,
      "DataSync automates and accelerates online data transfer between on-prem storage and S3, EFS or FSx."),
    Q("Match the storage type: block → ?, file → ?, object → ?",
      ["EBS, EFS, S3", "S3, EBS, EFS", "EFS, S3, EBS", "Glacier, EBS, EFS"], 0,
      "EBS = block volumes, EFS = shared file system, S3 = object storage. (Module 7 knowledge-check style.)"),
    Q("Which storage option is temporary and loses its data when the instance is stopped or terminated?",
      ["Amazon EBS", "Amazon EFS", "EC2 instance store", "Amazon S3"], 2,
      "Instance store is ephemeral block storage physically attached to the host."),
  ]
});
