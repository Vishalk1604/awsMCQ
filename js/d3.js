/* Modules 7–9 */
M({
  id: 7, title: "EC2 Instance Types & Purchase Options", short: "Instance families, On-Demand, RIs, Savings Plans, Spot, Dedicated, cost optimisation",
  topics: [
    ["fam", "Instance families", `
<table>
<tr><th>Family</th><th>Letters</th><th>Optimised for</th><th>Typical workloads</th></tr>
<tr><td><b>General Purpose</b></td><td>M, T, A, Mac</td><td>Balanced CPU, memory and network</td><td>Web servers, code repositories, small databases, dev/test. <b>T = burstable</b> (earns CPU credits while idle, spends them in bursts).</td></tr>
<tr><td><b>Compute Optimized</b></td><td>C</td><td>High-performance processors</td><td>Batch processing, high-performance web servers, scientific modelling, dedicated gaming servers, ML inference, media transcoding</td></tr>
<tr><td><b>Memory Optimized</b></td><td>R, X, z, u-</td><td>Large datasets <b>in memory</b></td><td>In-memory databases and caches (Redis), high-performance relational and NoSQL DBs, real-time big-data analytics</td></tr>
<tr><td><b>Storage Optimized</b></td><td>I, D, H</td><td>High sequential read/write to large <b>local</b> datasets, high IOPS</td><td>Data warehousing, distributed file systems (HDFS), OLTP, log processing</td></tr>
<tr><td><b>Accelerated Computing</b></td><td>P, G, Trn, Inf, F</td><td>Hardware accelerators (GPU, FPGA, Trainium, Inferentia)</td><td>ML training and inference, graphics, video rendering, HPC</td></tr>
</table>
<p class="tip">Memory hooks: <b>C</b> = CPU/Compute · <b>R</b> = RAM · <b>I</b> = IOPS · <b>D</b> = Dense storage · <b>P/G</b> = GPUs · <b>T</b> = Tiny/Turbo burst · <b>M</b> = Middle/Main (balanced).</p>`],
    ["od", "On-Demand Instances", `
<ul><li>Pay for compute by the <b>second</b> (Linux, Windows; <b>60-second minimum</b>) or by the hour (some OSes). <b>No commitment, no up-front payment.</b></li>
<li>Highest price per hour, maximum flexibility. Never interrupted by AWS.</li>
<li>Best for <b>short-term, spiky or unpredictable</b> workloads that can't be interrupted, and for first-time testing and dev/test.</li></ul>`],
    ["ri", "Reserved Instances (RIs)", `
<ul><li>A <b>1-year or 3-year</b> commitment to a specific instance configuration (type, platform, tenancy, Region or AZ) in exchange for a big discount.</li>
<li><b>Standard RI</b>: up to <b>72%</b> off. You can't change the instance family.</li>
<li><b>Convertible RI</b>: up to <b>66%</b> off. You can exchange it for a different family, OS or tenancy.</li>
<li>Payment options: <b>All Upfront</b> (largest discount) &gt; <b>Partial Upfront</b> &gt; <b>No Upfront</b> (smallest discount).</li>
<li>Zonal RIs also reserve capacity in an AZ. Regional RIs give flexibility across AZs.</li>
<li>Best for <b>steady-state, predictable</b> usage, such as a database running 24×7.</li></ul>`],
    ["sp", "Savings Plans", `
<ul><li>Commit to a consistent amount of compute usage, <b>measured in $/hour</b>, for <b>1 or 3 years</b>.</li>
<li><b>Compute Savings Plans</b>: up to <b>66%</b> off. Most flexible. Apply automatically across EC2 (any family, size, Region, OS, tenancy), <b>AWS Fargate and AWS Lambda</b>.</li>
<li><b>EC2 Instance Savings Plans</b>: up to <b>72%</b> off. Locked to one instance family in one Region (size, OS and AZ can change).</li>
<li>Usage above the commitment is billed at On-Demand rates.</li></ul>`],
    ["spot", "Spot Instances", `
<ul><li>Use <b>spare EC2 capacity</b> at up to <b>90% off</b> On-Demand prices.</li>
<li>AWS can <b>reclaim</b> them when it needs the capacity back, with a <b>2-minute interruption notice</b>.</li>
<li>Best for <b>fault-tolerant, flexible, stateless</b> workloads: batch jobs, big data, CI/CD, image and video rendering, test environments.</li>
<li>Not for critical jobs that can't be interrupted, or for databases.</li></ul>`],
    ["ded", "Dedicated Hosts, Dedicated Instances & Capacity Reservations", `
<table>
<tr><th>Option</th><th>What you get</th><th>Use case</th></tr>
<tr><td><b>Dedicated Hosts</b></td><td>A whole <b>physical server</b> dedicated to you, with <b>visibility and control of sockets, cores and host placement</b>. Billed per host.</td><td><b>Bring your own server-bound licences</b> (per-socket or per-core: Windows Server, SQL Server, Oracle), compliance</td></tr>
<tr><td><b>Dedicated Instances</b></td><td>Instances on hardware dedicated to one customer (single-tenant), but <b>no visibility or control</b> of the underlying host</td><td>Isolation requirements without licensing needs</td></tr>
<tr><td><b>On-Demand Capacity Reservations</b></td><td>Reserve capacity in a <b>specific AZ</b> for <b>any duration</b>, with no 1- or 3-year term. Billed at On-Demand rates whether used or not. Combine with Savings Plans or regional RIs for a discount.</td><td>Guaranteed capacity for events, DR, planned launches</td></tr>
</table>`],
    ["cost", "Pricing models & cost optimisation", `
<ul>
<li><b>Right-sizing</b>: choose the cheapest instance type and size that still meets performance needs. Use CloudWatch metrics and <b>AWS Compute Optimizer</b> recommendations.</li>
<li><b>Increase elasticity</b>: use Auto Scaling, and <b>stop dev/test instances</b> outside working hours (On-Demand is charged only while running).</li>
<li><b>Choose the right pricing model</b>: steady baseline → RIs or Savings Plans; spikes → On-Demand; interruptible batch → Spot.</li>
<li><b>Measure and monitor</b>: Cost Explorer, AWS Budgets, cost allocation tags.</li>
<li>Also: newer generations (better price and performance), Graviton (ARM) instances.</li>
</ul>`]
  ],
  qs: [
    ["fam", "Which instance family is BEST for a general web server or code repository with balanced resource needs?", ["Compute optimized (C)", "General purpose (M/T)", "Memory optimized (R)", "Storage optimized (I)"], 1, "General purpose instances balance compute, memory and networking for varied workloads."],
    ["fam", "A company runs batch processing, scientific modelling and dedicated gaming servers that need high-performance CPUs. Which family?", ["General purpose", "Compute optimized", "Memory optimized", "Storage optimized"], 1, "Compute optimized (C family) instances suit compute-bound applications that benefit from high-performance processors."],
    ["fam", "Which family is designed for in-memory databases and real-time processing of large datasets in memory?", ["Memory optimized (R/X)", "Compute optimized (C)", "Accelerated computing (P/G)", "General purpose (T)"], 0, "Memory optimized instances are fast for workloads that process large datasets in memory."],
    ["fam", "A big-data cluster needs high sequential read/write throughput to very large datasets on local storage. Which family?", ["General purpose", "Memory optimized", "Storage optimized", "Accelerated computing"], 2, "Storage optimized (I, D, H) instances give high, low-latency IOPS to local storage for data warehousing and distributed file systems."],
    ["fam", "Which family should you use to train deep-learning models on GPUs?", ["Compute optimized", "Accelerated computing (P/G/Trn)", "Storage optimized", "General purpose"], 1, "Accelerated computing instances use GPUs or ML accelerators for ML training, graphics and HPC."],
    ["fam", "What does the 'T' family (e.g. t3.micro) offer?", ["Dedicated GPUs", "Burstable performance using CPU credits", "Large local NVMe storage", "Terabytes of memory"], 1, "T instances provide a baseline CPU level and can burst by spending accumulated CPU credits. They suit low or variable usage."],
    ["od", "Which pricing option lets you pay only for what you use, with NO up-front commitment and NO risk of interruption?", ["Reserved Instances", "On-Demand Instances", "Spot Instances", "Savings Plans"], 1, "On-Demand has no commitment and per-second or per-hour billing. Spot also has no commitment but can be interrupted."],
    ["od", "How are Linux On-Demand instances billed?", ["Per day", "Per second, with a 60-second minimum", "Per month", "Per request"], 1, "Linux and Windows On-Demand (and Spot and RI) usage is billed per second after a 60-second minimum."],
    ["od", "A developer is testing a new app for a few days and doesn't know how much capacity it will need. Which pricing option is BEST?", ["3-year Standard RI", "On-Demand", "Dedicated Host", "EC2 Instance Savings Plan"], 1, "Short-term, unpredictable usage with no commitment suits On-Demand."],
    ["ri", "A database will run 24×7 for the next 3 years on the same instance type. Which option gives the GREATEST discount?", ["On-Demand", "Standard Reserved Instance, 3-year, All Upfront", "Convertible RI, 1-year, No Upfront", "Dedicated Instance"], 1, "Standard RIs give up to 72% off. A longer term and more up-front payment give the biggest discount."],
    ["ri", "Which Reserved Instance payment option gives the LARGEST discount?", ["No Upfront", "Partial Upfront", "All Upfront", "Monthly"], 2, "Paying everything up front gives the biggest discount. No Upfront gives the smallest."],
    ["ri", "Which Reserved Instance type lets you change instance family, OS or tenancy during the term?", ["Standard RI", "Convertible RI", "Scheduled RI", "Spot RI"], 1, "Convertible RIs (up to 66% off) can be exchanged for different configurations. Standard RIs (up to 72% off) can't change family."],
    ["ri", "Which term lengths are available for Reserved Instances and Savings Plans?", ["1 month or 6 months", "1 year or 3 years", "5 years only", "Any number of days"], 1, "Both are offered as 1-year or 3-year commitments."],
    ["sp", "A company commits to $10/hour of compute for 1 year and wants the discount to apply across EC2, AWS Fargate and AWS Lambda. Which option?", ["EC2 Instance Savings Plan", "Compute Savings Plan", "Standard Reserved Instance", "Spot Fleet"], 1, "Compute Savings Plans apply automatically across EC2 (any family, size, Region, OS), Fargate and Lambda."],
    ["sp", "How does an EC2 Instance Savings Plan differ from a Compute Savings Plan?", ["It covers Lambda too", "It is locked to one instance family in one Region and gives a higher discount (up to 72%)", "It has no commitment", "It's only for Spot Instances"], 1, "EC2 Instance SPs trade flexibility (fixed family and Region) for a higher discount. Compute SPs are more flexible (up to 66%)."],
    ["spot", "Which option offers up to 90% off On-Demand but may be interrupted by AWS?", ["Reserved Instances", "Spot Instances", "Dedicated Hosts", "Capacity Reservations"], 1, "Spot Instances use spare EC2 capacity at steep discounts and suit fault-tolerant workloads."],
    ["spot", "How much warning does AWS give before interrupting a Spot Instance?", ["No warning", "30 seconds", "2 minutes", "1 hour"], 2, "EC2 sends a Spot interruption notice two minutes before reclaiming the instance."],
    ["spot", "Which workload is the BEST fit for Spot Instances?", ["A production database that must never stop", "Image rendering jobs that can be restarted if interrupted", "A payment system with strict uptime needs", "A domain controller"], 1, "Spot suits flexible, fault-tolerant jobs that can handle interruptions, such as batch, rendering and CI."],
    ["ded", "A company wants to use its existing per-socket, server-bound software licences on AWS. Which option should it choose?", ["Dedicated Hosts", "Spot Instances", "On-Demand Instances", "Savings Plans"], 0, "Dedicated Hosts give you a physical server with visibility of sockets and cores, which allows bring-your-own server-bound licences."],
    ["ded", "What is the difference between Dedicated Instances and Dedicated Hosts?", ["There is no difference", "Dedicated Instances run on single-tenant hardware but give no visibility or control of host sockets and placement; Dedicated Hosts do", "Dedicated Hosts are shared with other customers", "Dedicated Instances are free"], 1, "Both are single-tenant. Only Dedicated Hosts give the host-level visibility needed for licensing."],
    ["ded", "A company needs guaranteed EC2 capacity in a specific Availability Zone next weekend, without a 1- or 3-year commitment. Which option?", ["Standard Reserved Instance", "On-Demand Capacity Reservation", "Spot Instance", "Compute Savings Plan"], 1, "Capacity Reservations reserve capacity in a specific AZ for any duration with no long-term commitment."],
    ["cost", "Which is the BEST cost-optimised mix for a workload with a steady baseline, daily spikes and nightly interruptible batch jobs?", ["All On-Demand", "Reserved Instances or Savings Plans for the baseline, On-Demand for spikes, Spot for batch", "All Spot", "Dedicated Hosts for everything"], 1, "Match each usage pattern to the cheapest pricing option that suits it."],
    ["cost", "What does right-sizing mean?", ["Always choosing the largest instance", "Choosing the lowest-cost instance type and size that still meets performance needs", "Buying 3-year RIs for everything", "Moving to another Region"], 1, "Right-sizing matches instance capacity to actual workload needs, often with CloudWatch data and Compute Optimizer."],
    ["cost", "Which AWS service recommends optimal EC2 instance types based on actual utilisation?", ["AWS Compute Optimizer", "Amazon Inspector", "AWS Artifact", "Amazon Macie"], 0, "Compute Optimizer analyses usage metrics and recommends right-sized instance types."],
    ["cost", "Why does stopping dev/test On-Demand instances at night save money?", ["Stopped instances get a free tier", "On-Demand instances are billed only while running (EBS storage still costs)", "AWS refunds unused hours", "It converts them to Spot"], 1, "Instance usage is billed only in the running state, so stopping idle instances cuts compute cost."],
  ]
});

M({
  id: 8, title: "AWS Elastic Beanstalk & Introduction to Serverless", short: "Applications, environments, tiers, platforms, serverless, AWS Lambda",
  topics: [
    ["eb", "Elastic Beanstalk overview", `
<ul>
<li><b>AWS Elastic Beanstalk</b> is <b>PaaS</b>. You <b>upload your code</b>, and Beanstalk automatically handles <b>deployment, capacity provisioning, load balancing, Auto Scaling and application health monitoring</b>.</li>
<li>You <b>keep full control</b> of the AWS resources it creates (EC2, ELB, Auto Scaling group, security groups) and can change or SSH into them.</li>
<li><b>No additional charge.</b> You pay only for the underlying resources.</li>
<li><b>Deployment policies:</b> All at once (fastest, downtime) · Rolling · Rolling with additional batch (keeps full capacity) · <b>Immutable</b> (new instances in a new ASG, safest, quick rollback) · Traffic splitting (canary).</li>
<li><b>Blue/green:</b> deploy to a cloned environment, then <b>swap environment URLs (CNAME swap)</b>.</li>
</ul>`],
    ["ebcomp", "Beanstalk components: application, version, environment, platform", `
<table>
<tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Application</b></td><td>A logical collection of Beanstalk components (environments, versions, environment configurations), like a <b>folder</b></td></tr>
<tr><td><b>Application version</b></td><td>A specific, <b>labelled iteration of deployable code</b> that points to a source bundle (ZIP/WAR) in <b>Amazon S3</b></td></tr>
<tr><td><b>Environment</b></td><td>A collection of AWS resources running <b>one application version</b> at a time (e.g. <i>myapp-prod</i>, <i>myapp-test</i>)</td></tr>
<tr><td><b>Environment configuration</b> / saved configuration</td><td>Parameters and settings that define how the environment and its resources behave. A saved configuration is a reusable template.</td></tr>
<tr><td><b>Platform</b></td><td>The combination of <b>OS + language runtime + web/app server + Beanstalk components</b>. Supported: Java SE, Tomcat, .NET (Windows/Linux), Node.js, PHP, Python, Ruby, Go, <b>Docker</b>.</td></tr>
</table>`],
    ["tier", "Environment tiers: web server vs worker", `
<table>
<tr><th></th><th><b>Web server tier</b></th><th><b>Worker tier</b></th></tr>
<tr><td>Purpose</td><td>Serves <b>HTTP(S) requests</b> from users</td><td>Runs <b>background / long-running jobs</b></td></tr>
<tr><td>Resources</td><td><b>Elastic Load Balancer</b> + Auto Scaling group of EC2 instances (+ CNAME URL)</td><td>Auto Scaling group + <b>Amazon SQS queue</b>. The <b>sqsd daemon</b> pulls messages and POSTs them to your app.</td></tr>
<tr><td>Example</td><td>Website front end, REST API</td><td>Image or video processing, sending emails, reports, scheduled tasks (<code>cron.yaml</code>)</td></tr>
</table>
<p class="tip">Decoupling pattern: the web tier puts a job on the SQS queue, and the worker tier processes it, so users don't wait for slow work.</p>`],
    ["sless", "Serverless computing", `
<p><b>Serverless</b> means building and running applications <b>without thinking about servers</b>:</p>
<ol><li><b>No server management</b>: no provisioning, patching or OS maintenance.</li>
<li><b>Flexible scaling</b>: scales automatically with usage, even to zero.</li>
<li><b>Pay for value</b>: you never pay for idle capacity.</li>
<li><b>Built-in high availability</b> and fault tolerance.</li></ol>
<p><b>Serverless AWS services:</b> <b>Lambda</b> (functions), <b>Fargate</b> (serverless containers), API Gateway, DynamoDB, S3, SQS, SNS, EventBridge, Step Functions, Aurora Serverless. <b>EC2 is NOT serverless.</b></p>`],
    ["lambda", "AWS Lambda", `
<ul>
<li>Runs your code (a <b>function</b>) in response to <b>events (triggers)</b>, such as S3 object uploads, DynamoDB Streams, API Gateway HTTP requests, SQS messages, SNS notifications and EventBridge schedules (cron).</li>
<li>Languages: Python, Node.js, Java, C#/.NET, Go, Ruby, PowerShell, custom runtimes, container images (up to 10 GB).</li>
<li>Memory <b>128 MB – 10,240 MB</b>. <b>CPU is allocated in proportion to memory</b>. Maximum timeout is <b>15 minutes (900 s)</b>. <code>/tmp</code> ephemeral storage up to 10 GB.</li>
<li><b>Billing:</b> number of <b>requests</b> + <b>duration</b> (per ms) × memory allocated (GB-seconds). Free tier: 1M requests and 400,000 GB-seconds per month.</li>
<li>Scales automatically by running more concurrent copies of the function.</li>
<li>Permissions come from an <b>execution role</b> (IAM). Logs go to CloudWatch.</li>
<li><b>Not suitable</b> for jobs longer than 15 minutes (use EC2, ECS/Fargate or Batch) or for jobs that need a persistent server.</li>
</ul>
<div class="callout">Classic example: a photo is uploaded to S3 → an S3 event triggers Lambda → Lambda creates a thumbnail → saves it to another bucket.</div>`]
  ],
  qs: [
    ["eb", "What does AWS Elastic Beanstalk do?", ["Stores objects", "Automatically handles deployment, capacity provisioning, load balancing, auto scaling and health monitoring for code you upload", "Provides a managed relational database", "Delivers content via edge locations"], 1, "You upload code, and Elastic Beanstalk takes care of the infrastructure while you keep control of it."],
    ["eb", "How is AWS Elastic Beanstalk priced?", ["Per application per month", "There is no additional charge; you pay only for the underlying AWS resources", "Per deployment", "A fixed annual licence"], 1, "Elastic Beanstalk itself is free. You pay for the EC2, ELB, S3 and other resources it provisions."],
    ["eb", "With Elastic Beanstalk, can you still access and change the underlying EC2 instances?", ["No, they are completely hidden", "Yes, you keep full control of the resources it creates", "Only with AWS Support", "Only on the Windows platform"], 1, "Beanstalk automates the infrastructure but doesn't lock you out. You can view, change and SSH into the resources."],
    ["eb", "How do you perform a blue/green deployment with Elastic Beanstalk?", ["Delete the old environment first", "Deploy to a cloned environment, then swap the environment URLs (CNAME swap)", "Use Spot Instances", "Change the Region"], 1, "Swapping environment URLs instantly moves traffic from the old (blue) to the new (green) environment."],
    ["eb", "Which Elastic Beanstalk deployment policy launches a full set of new instances in a new Auto Scaling group, giving the safest and quickest rollback?", ["All at once", "Rolling", "Immutable", "Manual"], 2, "Immutable deployments launch new instances. If they fail health checks, they're simply terminated, so rollback is safe."],
    ["ebcomp", "In Elastic Beanstalk, what is an 'application'?", ["A single EC2 instance", "A logical collection of components including environments, versions and environment configurations", "An SQS queue", "A Docker image"], 1, "An application is like a folder that holds its versions and environments."],
    ["ebcomp", "In Elastic Beanstalk, an 'application version' is:", ["A running fleet of EC2 instances", "A specific, labelled iteration of deployable code, stored as a source bundle in Amazon S3", "A load balancer", "The platform OS version"], 1, "Each application version points to an S3 object containing the deployable code (e.g. a ZIP or WAR file)."],
    ["ebcomp", "An Elastic Beanstalk 'environment' is:", ["A collection of AWS resources running one application version", "A Region", "An IAM role", "A CloudFormation template only"], 0, "Each environment runs only one application version at a time, but you can have many environments."],
    ["ebcomp", "What is an Elastic Beanstalk 'platform'?", ["An AWS Region", "A combination of OS, language runtime, web/application server and Beanstalk components", "A pricing plan", "A VPC"], 1, "Platforms include Java, .NET, Node.js, PHP, Python, Ruby, Go, Docker and Tomcat."],
    ["tier", "Which Elastic Beanstalk environment tier handles HTTP(S) requests from users?", ["Worker tier", "Web server tier", "Database tier", "Cache tier"], 1, "The web server tier uses an Elastic Load Balancer and an Auto Scaling group to serve web requests."],
    ["tier", "Which Elastic Beanstalk tier processes long-running background tasks from a queue?", ["Web server tier", "Worker tier, using Amazon SQS", "Edge tier", "Lambda tier"], 1, "Worker environments pull messages from an SQS queue through the sqsd daemon and process them in the background."],
    ["tier", "Users upload videos that take several minutes to process. How should an Elastic Beanstalk application handle this?", ["Process it in the web server tier while the user waits", "Have the web tier send a message to SQS and a worker tier process it", "Use a bigger load balancer", "Use S3 Glacier"], 1, "Moving slow jobs to a worker tier through SQS decouples the app and keeps the web tier responsive."],
    ["sless", "Which is a characteristic of serverless computing?", ["You patch the operating system", "You pay for idle capacity", "No server management and automatic scaling, paying only for usage", "You must choose an instance type"], 2, "Serverless means no servers to manage, automatic scaling, paying for value, and built-in high availability."],
    ["sless", "Which of the following is NOT a serverless service?", ["AWS Lambda", "AWS Fargate", "Amazon DynamoDB", "Amazon EC2"], 3, "With EC2 you provision and manage servers (IaaS)."],
    ["sless", "Which AWS service runs containers without you managing servers or clusters of EC2 instances?", ["AWS Fargate", "Amazon EC2", "Dedicated Hosts", "AWS Outposts"], 0, "Fargate is serverless compute for containers (ECS/EKS)."],
    ["lambda", "What is the maximum execution time (timeout) of an AWS Lambda function?", ["5 minutes", "15 minutes", "1 hour", "24 hours"], 1, "Lambda functions can run for up to 15 minutes (900 seconds) per invocation."],
    ["lambda", "How is AWS Lambda billed?", ["Per hour the function is deployed", "By number of requests and execution duration (based on memory allocated)", "By instance type", "A flat monthly fee"], 1, "You're charged per request and per GB-second of compute time, measured in milliseconds."],
    ["lambda", "A thumbnail must be generated automatically whenever an image is uploaded to an S3 bucket. What is the MOST suitable serverless solution?", ["Run a cron job on an EC2 instance", "Configure an S3 event notification to trigger an AWS Lambda function", "Use Amazon EBS snapshots", "Use AWS Storage Gateway"], 1, "Lambda is event-driven, and S3 events are a classic trigger."],
    ["lambda", "Which workload is NOT a good fit for AWS Lambda?", ["Processing S3 uploads", "A REST API backend behind API Gateway", "A single 4-hour video-encoding job", "A nightly scheduled clean-up"], 2, "Lambda's 15-minute maximum rules out multi-hour jobs. Use EC2, AWS Batch or ECS/Fargate instead."],
    ["lambda", "How do you give a Lambda function more CPU power?", ["Choose a larger instance type", "Increase its memory allocation (CPU scales in proportion)", "Turn on Auto Scaling", "Add an EBS volume"], 1, "Lambda allocates CPU in proportion to configured memory (128 MB – 10,240 MB)."],
    ["lambda", "How does a Lambda function get permission to write to a DynamoDB table?", ["Through its security group", "Through its IAM execution role", "Through a key pair", "No permission is needed"], 1, "Each function assumes an execution role, and its IAM policies define what AWS APIs the function can call."],
    ["lambda", "What happens when 1,000 events arrive at once for a Lambda function?", ["They queue on one server", "Lambda automatically runs many concurrent copies of the function to handle them", "You must launch more EC2 instances", "Requests are rejected"], 1, "Lambda scales automatically by creating more execution environments, up to the account's concurrency limit."],
  ]
});

M({
  id: 9, title: "Amazon EBS & AWS Backup", short: "EBS volume types, snapshots, AMIs from snapshots, encryption, backup plans & vaults",
  topics: [
    ["ebs", "Amazon EBS basics (vs instance store)", `
<ul>
<li><b>Amazon EBS (Elastic Block Store)</b>: <b>persistent block storage</b> volumes for EC2, like a virtual hard disk. Data <b>persists independently</b> of the instance's life (stop/start keeps the data).</li>
<li>A volume lives in <b>one Availability Zone</b> and attaches only to instances <b>in the same AZ</b>. It is automatically replicated <b>within that AZ</b>.</li>
<li>Normally attached to <b>one instance at a time</b>. <b>io1/io2 support Multi-Attach</b> (up to 16 Nitro instances in the same AZ).</li>
<li><b>Elastic Volumes</b>: increase size, change type, or tune IOPS while the volume is in use.</li>
<li>Pricing: you pay for <b>provisioned</b> GB per month (plus provisioned IOPS and throughput where applicable), even if the volume is empty.</li>
</ul>
<table><tr><th></th><th>EBS volume</th><th>Instance store</th></tr>
<tr><td>Persistence</td><td>Persistent, survives stop/start</td><td><b>Ephemeral</b>, lost on stop, hibernate or terminate (survives a reboot)</td></tr>
<tr><td>Location</td><td>Network-attached, in the same AZ</td><td>Physically attached to the host</td></tr>
<tr><td>Snapshots</td><td>Yes</td><td>No</td></tr>
<tr><td>Use</td><td>Boot volumes, databases, anything you must keep</td><td>Caches, buffers, scratch data, temporary files</td></tr></table>`],
    ["ebstype", "EBS volume types: gp3, gp2, io2, io1, st1, sc1", `
<table>
<tr><th>Type</th><th>Category</th><th>Key facts</th><th>Use cases</th><th>Boot?</th></tr>
<tr><td><b>gp3</b></td><td>General Purpose SSD</td><td>Baseline <b>3,000 IOPS and 125 MiB/s at any size</b>. Provision extra IOPS and throughput <b>independently of capacity</b>. About 20% cheaper per GB than gp2.</td><td>Boot volumes, dev/test, most apps, virtual desktops</td><td>✅</td></tr>
<tr><td>gp2</td><td>General Purpose SSD (previous generation)</td><td>IOPS <b>tied to size</b> (3 IOPS per GiB, with bursting)</td><td>Legacy</td><td>✅</td></tr>
<tr><td><b>io2 Block Express</b> / io1</td><td>Provisioned IOPS SSD</td><td>Highest performance, sub-millisecond latency, up to 256,000 IOPS. io2 durability 99.999%. Multi-Attach.</td><td><b>Mission-critical, I/O-intensive databases</b> (Oracle, SAP HANA, SQL Server)</td><td>✅</td></tr>
<tr><td><b>st1</b></td><td>Throughput Optimized <b>HDD</b></td><td>Low cost, high <b>throughput</b> for frequently accessed sequential data</td><td><b>Big data, data warehouses, log processing</b>, streaming</td><td>❌</td></tr>
<tr><td><b>sc1</b></td><td><b>Cold HDD</b></td><td><b>Lowest cost</b> per GB</td><td>Infrequently accessed ("cold") data</td><td>❌</td></tr>
</table>
<p class="tip">SSD = IOPS (small random I/O). HDD = throughput (large sequential I/O). <b>HDD types (st1, sc1) can't be boot volumes.</b></p>`],
    ["snap", "Snapshots, AMIs from snapshots & Data Lifecycle Manager", `
<ul>
<li>An <b>EBS snapshot</b> is a <b>point-in-time</b> backup stored durably in <b>Amazon S3</b> (managed by AWS, not visible in your buckets).</li>
<li><b>Incremental</b>: the first snapshot copies all used blocks, and later ones save only changed blocks. Deleting a snapshot removes only data that no other snapshot needs.</li>
<li>Snapshots are <b>Regional</b>. You can <b>create a volume in any AZ</b> of that Region from a snapshot (this is how you move a volume to another AZ), and you can <b>copy snapshots to other Regions</b> (DR, migration) or share them with other accounts.</li>
<li><b>Creating an AMI from a snapshot</b>: take a snapshot of an instance's root volume, then <i>Actions → Create image from snapshot</i> (register an AMI) and launch identical instances from it. (Creating an AMI from an instance also creates snapshots automatically.)</li>
<li>Automation: <b>Amazon Data Lifecycle Manager (DLM)</b> creates, retains and deletes EBS snapshots and AMIs on a schedule. <b>AWS Backup</b> can also do it centrally.</li>
<li>Extras: <b>Snapshot Archive</b> (up to 75% cheaper for rarely needed snapshots), <b>Recycle Bin</b> (recover deleted snapshots), <b>Fast Snapshot Restore</b>.</li>
<li>Taking snapshots (backups) is the <b>customer's responsibility</b>.</li>
</ul>`],
    ["enc", "EBS encryption", `
<ul>
<li>Uses <b>AWS KMS</b> keys (AWS managed key <code>aws/ebs</code>, or a customer managed key) with AES-256.</li>
<li>Once a volume is encrypted, these are all encrypted: <b>data at rest</b> in the volume, <b>data moving between the instance and the volume</b>, <b>all snapshots</b> of it, and <b>all volumes created from those snapshots</b>.</li>
<li>Handled by the EC2 host, with minimal performance impact and no change to your applications.</li>
<li><b>Encryption by default</b>: a per-Region account setting that encrypts every new EBS volume and snapshot copy.</li>
<li>You can't encrypt an existing unencrypted volume in place. Instead: <b>snapshot → copy the snapshot with encryption on → create a new volume from the encrypted copy</b> (or launch from an encrypted AMI).</li>
</ul>`],
    ["backup", "AWS Backup overview", `
<ul>
<li><b>AWS Backup</b> is a fully managed, <b>centralised, policy-based</b> service that automates backups <b>across many AWS services</b> from one console.</li>
<li>Supported resources: <b>EC2 instances, EBS volumes, S3, RDS & Aurora, DynamoDB, EFS, FSx</b>, Storage Gateway volumes, DocumentDB, Neptune, Redshift, VMware VMs and more. (Not IAM users, not Route 53.)</li>
<li>Features: scheduled backups, retention and lifecycle (move to cold storage), <b>cross-Region and cross-account copies</b> (with AWS Organizations), centralised monitoring, <b>Backup Audit Manager</b> compliance reports, restore testing.</li>
<li>Why it matters: one place to enforce backup policy for compliance, instead of separate scripts per service.</li>
</ul>`],
    ["plan", "Backup plans, rules, vaults & recovery points", `
<table>
<tr><th>Concept</th><th>Meaning</th></tr>
<tr><td><b>Backup plan</b></td><td>A policy that defines <b>when and how</b> to back up resources. It contains one or more <b>backup rules</b>.</td></tr>
<tr><td><b>Backup rule</b></td><td>Schedule/frequency (e.g. daily at 5 AM, cron), <b>backup window</b>, <b>lifecycle</b> (transition to cold storage after X days), <b>retention</b> (delete after Y days), target vault, and <b>copy to another Region or account</b></td></tr>
<tr><td><b>Resource assignment</b></td><td>Which resources the plan protects, by <b>tags</b> (e.g. <code>backup=daily</code>, so new tagged resources are covered automatically) or by resource IDs/ARNs</td></tr>
<tr><td><b>Backup vault</b></td><td>A <b>container that stores and organises recovery points</b>, encrypted with a <b>KMS key</b>. Access is controlled by vault access policies.</td></tr>
<tr><td><b>Vault Lock</b></td><td><b>WORM</b> (write-once-read-many) protection that stops anyone, even root, from deleting backups early (governance or compliance mode)</td></tr>
<tr><td><b>Recovery point</b></td><td>One backup of a resource at a point in time, used to <b>restore</b></td></tr>
</table>`]
  ],
  qs: [
    ["ebs", "What type of storage does Amazon EBS provide?", ["Object storage", "Block storage volumes for EC2 instances", "Shared file storage over NFS", "Archive tape storage"], 1, "EBS provides persistent block-level storage volumes for EC2 instances."],
    ["ebs", "An EBS volume in us-east-1a needs to be attached to an instance. Where must the instance be?", ["In any Region", "In the same Availability Zone (us-east-1a)", "In any AZ in us-east-1", "In an edge location"], 1, "EBS volumes are AZ-scoped and can attach only to instances in the same AZ."],
    ["ebs", "What happens to the data on an EBS root volume when you STOP and later START the instance?", ["It is erased", "It persists", "It moves to S3 Glacier", "It becomes read-only"], 1, "EBS is persistent storage. Only instance-store data is lost on stop."],
    ["ebs", "Which statement about EC2 instance store is TRUE compared with EBS?", ["It persists after the instance stops", "It is temporary storage physically attached to the host; data is lost when the instance stops or terminates", "It can be snapshotted to S3", "It can move between AZs"], 1, "Instance store is very fast but ephemeral. Use it for caches and scratch data only."],
    ["ebs", "Which EBS volume types support Multi-Attach to several instances in the same AZ?", ["gp2 and gp3", "io1 and io2 (Provisioned IOPS)", "st1 and sc1", "None"], 1, "Only Provisioned IOPS SSD volumes (io1/io2) support Multi-Attach."],
    ["ebstype", "Which statement about gp3 volumes is TRUE?", ["IOPS scale only with volume size", "They give a baseline of 3,000 IOPS and 125 MiB/s at any size, and you can provision more independently", "They are HDD-based", "They can't be used as boot volumes"], 1, "gp3 separates performance from capacity, a key improvement over gp2."],
    ["ebstype", "A mission-critical database needs sustained, very high IOPS and sub-millisecond latency. Which EBS volume type?", ["sc1", "st1", "gp2", "io2 Block Express"], 3, "Provisioned IOPS SSD (io2 Block Express) is designed for the most demanding I/O-intensive workloads."],
    ["ebstype", "A log-processing and big-data workload needs low-cost, high-throughput sequential access to frequently accessed data. Which volume?", ["st1 (Throughput Optimized HDD)", "sc1 (Cold HDD)", "io2", "gp3"], 0, "st1 is optimised for throughput-heavy workloads such as big data, data warehouses and log processing."],
    ["ebstype", "Which EBS volume type is the LOWEST-cost option for infrequently accessed data?", ["gp3", "io1", "st1", "sc1"], 3, "sc1 Cold HDD has the lowest cost per GB, for cold data."],
    ["ebstype", "Choose TWO EBS volume types that CANNOT be used as boot volumes.", ["gp3", "io2", "st1", "sc1", "gp2"], [2, 3], "HDD volumes (st1 and sc1) can't be boot volumes. The SSD types can."],
    ["ebstype", "Which is the default general-purpose SSD volume type recommended for most workloads, including boot volumes?", ["gp3", "sc1", "st1", "Magnetic (standard)"], 0, "gp3 balances price and performance and is the recommended default."],
    ["snap", "Which statement about EBS snapshots is TRUE?", ["They are full copies every time", "They are point-in-time, incremental backups stored in Amazon S3", "They are stored on the instance store", "They can't be copied to another Region"], 1, "Only blocks changed since the last snapshot are saved. Snapshots are stored durably in S3 and can be copied across Regions."],
    ["snap", "How do you move an EBS volume's data from one AZ to another?", ["Detach it and reattach it to an instance in the other AZ", "Create a snapshot, then create a new volume from it in the target AZ", "Change the volume's AZ setting", "Use CloudFront"], 1, "Snapshots are Regional, so you can restore a volume from one in any AZ of the Region."],
    ["snap", "You want to launch new instances identical to an existing instance's root volume. Which is a valid approach?", ["Create an AMI from a snapshot of the root volume", "Copy the instance store", "Use S3 versioning", "Change the instance type"], 0, "You can register an AMI from an EBS snapshot of a root volume and launch instances from it."],
    ["snap", "Under the Shared Responsibility Model, what must the customer do to protect EBS data against loss?", ["Nothing, AWS backs up all volumes automatically", "Create EBS snapshots (backups)", "Replace failed disks", "Replicate volumes across AZs manually"], 1, "EBS replicates within an AZ, but backups (snapshots) are the customer's responsibility."],
    ["snap", "Which service is designed specifically to automate the creation, retention and deletion of EBS snapshots?", ["Amazon Data Lifecycle Manager", "AWS Config", "Amazon Inspector", "AWS Artifact"], 0, "Data Lifecycle Manager (DLM) automates the lifecycle of EBS snapshots and AMIs with policies."],
    ["snap", "Why would you copy an EBS snapshot to another Region?", ["To make it cheaper", "For disaster recovery or to launch the workload in that Region", "Snapshots must live in two Regions", "To encrypt it with an SSH key"], 1, "Cross-Region snapshot copies support DR and geographic expansion, since a snapshot can only restore within its own Region."],
    ["enc", "How do you encrypt an existing UNENCRYPTED EBS volume?", ["Tick 'encrypt' on the existing volume", "Create a snapshot, copy the snapshot with encryption on, then create a new volume from it", "It's impossible after creation and there is no workaround", "Detach and reattach the volume"], 1, "You can't encrypt an existing volume directly, so use the snapshot → encrypted copy → new volume method."],
    ["enc", "Which service provides the keys used for EBS encryption?", ["AWS Certificate Manager", "AWS KMS", "AWS IAM", "Amazon Macie"], 1, "EBS encryption uses AWS KMS keys (AWS managed or customer managed)."],
    ["enc", "When an EBS volume is encrypted, which of these are ALSO encrypted?", ["Only the data at rest", "Data at rest, data moving between the instance and the volume, its snapshots, and volumes created from those snapshots", "Only snapshots", "Nothing else"], 1, "EBS encryption covers data at rest, data in transit between the instance and the volume, and all snapshots and volumes derived from it."],
    ["enc", "A company wants EVERY new EBS volume in a Region to be encrypted automatically. What should it enable?", ["S3 default encryption", "EBS encryption by default for that Region", "Termination protection", "CloudTrail"], 1, "EBS encryption by default is an account setting per Region that forces encryption of new volumes."],
    ["backup", "What is AWS Backup?", ["A tape library", "A fully managed, centralised, policy-based service that automates backups across many AWS services", "An EC2 instance type", "A replacement for S3"], 1, "AWS Backup centralises and automates data protection across EC2, EBS, RDS, DynamoDB, EFS, FSx, S3 and more."],
    ["backup", "Choose TWO resources that AWS Backup can protect.", ["Amazon EFS file systems", "IAM users", "Amazon DynamoDB tables", "Route 53 domain registrations", "AWS CLI profiles"], [0, 2], "AWS Backup supports EFS, DynamoDB, EBS, EC2, RDS, FSx, S3 and more. IAM users and domain registrations aren't backup resources."],
    ["backup", "What is the main advantage of AWS Backup over separate per-service backup scripts?", ["It is the only way to take EBS snapshots", "One central place to define, automate and audit backup policies across services and accounts", "It makes storage free", "It removes the need for encryption"], 1, "Central, policy-based management makes backup compliance consistent and auditable."],
    ["plan", "In AWS Backup, what defines WHEN and HOW resources are backed up (frequency, window, retention, lifecycle)?", ["Backup vault", "Backup plan (with backup rules)", "Recovery point", "Snapshot"], 1, "A backup plan contains backup rules that set the schedule, window, lifecycle, retention and copy actions."],
    ["plan", "In AWS Backup, what is a backup vault?", ["A physical safe", "A container that stores and organises recovery points, encrypted with a KMS key", "An S3 bucket you manage", "A type of EBS volume"], 1, "Backup vaults hold your recovery points, and Vault Lock adds WORM protection."],
    ["plan", "How can you assign resources to an AWS Backup plan so that new resources are protected automatically?", ["By tags", "By Region names", "By instance types", "It isn't possible"], 0, "Tag-based assignment automatically includes any resource that carries the matching tag."],
    ["plan", "Which AWS Backup feature stops anyone, even administrators, from deleting backups before their retention ends?", ["Backup Vault Lock (WORM)", "Lifecycle to cold storage", "Backup window", "Tag policies"], 0, "Vault Lock enforces write-once-read-many protection on the recovery points in a vault."],
    ["plan", "In AWS Backup, a 'recovery point' is:", ["The Region you restore to", "A backup of a resource at a specific point in time, used for restores", "A tag", "The backup schedule"], 1, "Each successful backup job creates a recovery point stored in a backup vault."],
  ]
});
