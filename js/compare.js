/* Confusion busters – side-by-side comparisons of topics that are easy to mix up */
window.COMPARE = [
  ["storage", "Block vs File vs Object storage (EBS, Instance store, EFS, FSx, S3, Glacier)", `
<table>
<tr><th></th><th>EBS</th><th>Instance store</th><th>EFS</th><th>FSx</th><th>S3</th><th>S3 Glacier classes</th></tr>
<tr><td>Type</td><td>Block</td><td>Block</td><td>File (NFS)</td><td>File (SMB / Lustre / NFS / iSCSI)</td><td>Object</td><td>Object (archive)</td></tr>
<tr><td>Scope</td><td><b>One AZ</b></td><td>The host machine</td><td><b>Regional</b> (multi-AZ) or One Zone</td><td>One or multi-AZ</td><td><b>Regional</b> (≥3 AZs)</td><td>Regional</td></tr>
<tr><td>Attached to</td><td><b>1 instance</b> (io1/io2 Multi-Attach)</td><td>Its own instance only</td><td><b>Thousands</b> of Linux clients</td><td>Many clients</td><td>Anything over HTTPS / API</td><td>Restore first (except Instant)</td></tr>
<tr><td>Persistence</td><td>Persistent</td><td><b>Ephemeral</b></td><td>Persistent</td><td>Persistent</td><td>Persistent, 11 nines</td><td>Persistent, 11 nines</td></tr>
<tr><td>Capacity</td><td>Provisioned size (pay for it)</td><td>Fixed by instance type</td><td><b>Elastic</b>, pay per use</td><td>Provisioned</td><td>Unlimited, pay per use</td><td>Unlimited</td></tr>
<tr><td>OS</td><td>Any</td><td>Any</td><td><b>Linux only</b></td><td>Windows (SMB) / Linux</td><td>Any</td><td>Any</td></tr>
<tr><td>Think of it as</td><td>A virtual hard disk</td><td>A RAM-disk-like scratch drive</td><td>A shared network drive (Linux)</td><td>A managed Windows/HPC file server</td><td>Unlimited web-accessible bucket</td><td>Cold archive vault</td></tr>
</table>
<p class="tip">Exam keyword → answer: "boot volume / database on one instance" → <b>EBS</b> · "temporary, scratch, cache, lost on stop" → <b>instance store</b> · "shared by many Linux instances across AZs" → <b>EFS</b> · "Windows SMB / Active Directory" → <b>FSx for Windows</b> · "HPC / ML with S3" → <b>FSx for Lustre</b> · "static website / unlimited / backups / data lake" → <b>S3</b> · "archive, cheapest, hours OK" → <b>Glacier Deep Archive</b>.</p>`],

  ["backup", "Snapshot vs AMI vs AWS Backup vs DLM vs S3 Versioning vs Replication", `
<table>
<tr><th>Feature</th><th>What it protects / does</th><th>Remember</th></tr>
<tr><td><b>EBS snapshot</b></td><td>Point-in-time, <b>incremental</b> backup of <b>one EBS volume</b>, stored in S3</td><td>Restore in any AZ of the Region. Copy across Regions.</td></tr>
<tr><td><b>AMI</b></td><td>A <b>launch template</b> for whole instances: root volume snapshot(s) + launch permissions + block device mapping</td><td>Used to <b>launch new instances</b>. Regional, so copy it to other Regions.</td></tr>
<tr><td><b>Amazon Data Lifecycle Manager</b></td><td><b>Automates EBS snapshots and AMIs</b> (create, retain, delete) on a schedule</td><td>EBS/AMI only</td></tr>
<tr><td><b>AWS Backup</b></td><td><b>Centralised, policy-based</b> backup across <b>many services</b> (EC2, EBS, RDS, DynamoDB, EFS, FSx, S3…), across accounts and Regions</td><td>Backup plan (when/how) + vault (where) + recovery points (the backups)</td></tr>
<tr><td><b>S3 Versioning</b></td><td>Keeps every <b>version of an object</b>, protecting against overwrite and delete</td><td>Same bucket. A delete adds a delete marker.</td></tr>
<tr><td><b>S3 Replication (CRR/SRR)</b></td><td><b>Copies objects</b> to another bucket (other Region or same Region) asynchronously</td><td>Needs versioning on both buckets. Not a backup on its own, because deletes and corruption can replicate too.</td></tr>
<tr><td><b>Glacier Vault Lock / S3 Object Lock / Backup Vault Lock</b></td><td><b>WORM</b>: data can't be deleted or changed during retention</td><td>For compliance</td></tr>
</table>`],

  ["move", "Moving data & hybrid: Storage Gateway vs DataSync vs Snow Family vs Transfer Acceleration", `
<table>
<tr><th>Service</th><th>Online/offline</th><th>Purpose</th><th>Choose when…</th></tr>
<tr><td><b>Storage Gateway</b></td><td>Online, <b>ongoing</b></td><td>On-premises apps <b>keep using</b> AWS storage through NFS, SMB, iSCSI or VTL, with a local cache</td><td>"hybrid", "on-prem apps access cloud storage", "replace tapes", "extend on-prem storage"</td></tr>
<tr><td><b>DataSync</b></td><td>Online, <b>move/sync</b></td><td>Fast, automated <b>copy/migration</b> of files from NFS, SMB or HDFS into S3, EFS or FSx (agent on-prem)</td><td>"migrate", "transfer TBs over the network", "scheduled sync", "integrity verification"</td></tr>
<tr><td><b>Snow Family</b> (Snowball Edge)</td><td><b>Offline</b> (physical device shipped)</td><td>Move <b>very large</b> data (tens of TB to PB) when the network is too slow</td><td>"limited bandwidth", "would take months online", "petabytes"</td></tr>
<tr><td><b>S3 Transfer Acceleration</b></td><td>Online</td><td>Faster <b>uploads to one S3 bucket</b> from far away, through edge locations</td><td>"global users upload to a central bucket"</td></tr>
<tr><td><b>S3 Replication</b></td><td>Online, automatic</td><td>Copy objects between buckets</td><td>"keep a copy in another Region"</td></tr>
</table>
<h4>Storage Gateway types at a glance</h4>
<table>
<tr><th>Gateway</th><th>Protocol</th><th>Backed by</th><th>Key phrase</th></tr>
<tr><td>S3 File Gateway</td><td>NFS / SMB</td><td>S3 objects</td><td>"files as S3 objects"</td></tr>
<tr><td>FSx File Gateway</td><td>SMB</td><td>FSx for Windows</td><td>"on-prem cache for FSx Windows shares"</td></tr>
<tr><td>Volume Gateway – <b>cached</b></td><td>iSCSI</td><td>S3 (primary), local cache</td><td>"primary data in AWS, hot data local"</td></tr>
<tr><td>Volume Gateway – <b>stored</b></td><td>iSCSI</td><td>Local (primary), async backup to S3 (EBS snapshots)</td><td>"entire dataset on-prem, low latency"</td></tr>
<tr><td>Tape Gateway</td><td>iSCSI VTL</td><td>S3 → Glacier Flexible / Deep Archive</td><td>"replace physical tapes, keep backup software"</td></tr>
</table>`],

  ["s3classes", "S3 storage classes & Glacier retrievals: full comparison", `
<table>
<tr><th>Class</th><th>AZs</th><th>Min duration</th><th>Retrieval time</th><th>Retrieval fee</th><th>Pick it when…</th></tr>
<tr><td>Standard</td><td>≥3</td><td>–</td><td>ms</td><td>No</td><td>Frequent access (default)</td></tr>
<tr><td>Intelligent-Tiering</td><td>≥3</td><td>–</td><td>ms*</td><td>No (monitoring fee)</td><td><b>Unknown / changing</b> access pattern</td></tr>
<tr><td>Standard-IA</td><td>≥3</td><td>30 d</td><td>ms</td><td>Yes</td><td>Infrequent but must be fast and multi-AZ</td></tr>
<tr><td>One Zone-IA</td><td><b>1</b></td><td>30 d</td><td>ms</td><td>Yes</td><td>Infrequent and <b>re-creatable</b></td></tr>
<tr><td>Glacier Instant Retrieval</td><td>≥3</td><td>90 d</td><td><b>ms</b></td><td>Yes</td><td>Archive accessed about <b>once a quarter</b>, needs instant access</td></tr>
<tr><td>Glacier Flexible Retrieval</td><td>≥3</td><td>90 d</td><td>Expedited <b>1–5 min</b> · Standard <b>3–5 h</b> · Bulk <b>5–12 h</b></td><td>Yes (Bulk free)</td><td>Archive, 1–2 times a year</td></tr>
<tr><td>Glacier Deep Archive</td><td>≥3</td><td><b>180 d</b></td><td>Standard <b>≤12 h</b> · Bulk <b>≤48 h</b></td><td>Yes</td><td><b>Cheapest</b>, 7–10 year compliance</td></tr>
</table>
<p class="tip">Common confusions: <b>Standard-IA vs One Zone-IA</b>: both have ms access and a 30-day minimum, but One Zone is a single AZ (cheaper, can be lost). <b>Glacier Instant vs Flexible</b>: Instant = ms, Flexible = minutes to hours. <b>Intelligent-Tiering</b> = "don't know the pattern".</p>`],

  ["ebstypes", "EBS volume types: SSD vs HDD", `
<table>
<tr><th>Need</th><th>Volume</th><th>Why not the others?</th></tr>
<tr><td>Most workloads, boot volume, good price</td><td><b>gp3</b></td><td>io2 costs more than needed. HDD types can't boot.</td></tr>
<tr><td>Critical DB, sustained very high IOPS, sub-ms latency</td><td><b>io2 Block Express</b></td><td>gp3 can't reach the same IOPS or durability</td></tr>
<tr><td>Big data, logs, data warehouse: <b>throughput</b>, frequently accessed</td><td><b>st1</b></td><td>SSD costs more per GB. sc1 is too slow for frequent use.</td></tr>
<tr><td>Cold, rarely accessed, cheapest block storage</td><td><b>sc1</b></td><td>–</td></tr>
</table>
<p class="tip">SSD (gp3, io2) is measured in <b>IOPS</b>. HDD (st1, sc1) is measured in <b>MB/s throughput</b>. "Cheapest EBS" = sc1. "Cheapest archive overall" = S3 Glacier Deep Archive (not EBS).</p>`],

  ["compute", "EC2 vs Elastic Beanstalk vs Lambda vs Fargate", `
<table>
<tr><th></th><th>EC2</th><th>Elastic Beanstalk</th><th>Lambda</th><th>Fargate</th></tr>
<tr><td>Model</td><td>IaaS</td><td>PaaS</td><td>Serverless / FaaS</td><td>Serverless containers</td></tr>
<tr><td>You manage</td><td>OS, patches, scaling, apps</td><td>Code (and you <i>can</i> tweak resources)</td><td>Function code only</td><td>Container image and task settings</td></tr>
<tr><td>Servers visible?</td><td>Yes</td><td>Yes (it creates EC2 for you)</td><td>No</td><td>No</td></tr>
<tr><td>Billing</td><td>Per second while running</td><td>Free. Pay for the EC2/ELB it creates.</td><td>Requests + duration (ms × memory)</td><td>vCPU and memory per second</td></tr>
<tr><td>Runtime limit</td><td>None</td><td>None</td><td><b>15 minutes</b></td><td>None</td></tr>
<tr><td>Best for</td><td>Full control, legacy apps, custom OS</td><td>Quickly deploying web apps without managing infrastructure</td><td>Event-driven, short tasks, APIs, automation</td><td>Containers without managing servers</td></tr>
</table>
<h4>Elastic Beanstalk terms</h4>
<table><tr><td><b>Application</b></td><td>The folder of everything</td></tr><tr><td><b>Application version</b></td><td>A labelled code bundle in S3</td></tr><tr><td><b>Environment</b></td><td>Running resources for ONE version</td></tr><tr><td><b>Platform</b></td><td>OS + runtime + server</td></tr><tr><td><b>Web server tier</b></td><td>HTTP requests (ELB + ASG)</td></tr><tr><td><b>Worker tier</b></td><td>Background jobs from an SQS queue</td></tr></table>`],

  ["pricing", "EC2 purchase options side by side", `
<table>
<tr><th>Option</th><th>Commitment</th><th>Discount</th><th>Interruptible?</th><th>Keyword</th></tr>
<tr><td>On-Demand</td><td>None</td><td>0%</td><td>No</td><td>"short-term, unpredictable, can't be interrupted, testing"</td></tr>
<tr><td>Standard RI</td><td>1/3 yr, fixed config</td><td>up to <b>72%</b></td><td>No</td><td>"steady state, 24×7, same instance for years"</td></tr>
<tr><td>Convertible RI</td><td>1/3 yr, can exchange</td><td>up to <b>66%</b></td><td>No</td><td>"may change instance family/OS"</td></tr>
<tr><td>Compute Savings Plan</td><td>$/hour, 1/3 yr</td><td>up to <b>66%</b></td><td>No</td><td>"flexible across EC2, Fargate, <b>Lambda</b>, Regions"</td></tr>
<tr><td>EC2 Instance Savings Plan</td><td>$/hour, 1/3 yr, one family + Region</td><td>up to <b>72%</b></td><td>No</td><td>"committed family in one Region"</td></tr>
<tr><td>Spot</td><td>None</td><td>up to <b>90%</b></td><td><b>Yes (2-min notice)</b></td><td>"fault-tolerant, batch, flexible start/end"</td></tr>
<tr><td>Dedicated Host</td><td>On-Demand or reserved</td><td>–</td><td>No</td><td>"<b>server-bound licences</b>, sockets/cores, compliance"</td></tr>
<tr><td>Dedicated Instance</td><td>–</td><td>–</td><td>No</td><td>"single-tenant hardware, no host control needed"</td></tr>
<tr><td>Capacity Reservation</td><td>Any duration, no term</td><td>0% (combine with SP/RI)</td><td>No</td><td>"guaranteed capacity in a <b>specific AZ</b>"</td></tr>
</table>
<p class="tip"><b>RI vs Savings Plan:</b> an RI commits to an <i>instance configuration</i>. A Savings Plan commits to a <i>$/hour spend</i>. <b>Dedicated Host vs Dedicated Instance:</b> only the Host gives socket/core visibility for licensing.</p>`],

  ["infra", "Region vs AZ vs Data center vs Edge location vs Local Zone vs Wavelength vs Outposts", `
<table>
<tr><th>Thing</th><th>Is…</th><th>Used for</th></tr>
<tr><td><b>Region</b></td><td>A geographic area with ≥3 AZs, isolated from other Regions</td><td>Data residency, latency, DR across Regions</td></tr>
<tr><td><b>Availability Zone</b></td><td>One or more data centers with redundant power and network inside a Region</td><td><b>High availability</b> (Multi-AZ)</td></tr>
<tr><td><b>Data center</b></td><td>The building with the servers</td><td>–</td></tr>
<tr><td><b>Edge location (PoP)</b></td><td>A cache/DNS site in a city (hundreds of them)</td><td><b>CloudFront</b>, Route 53, Transfer Acceleration. <b>No EC2.</b></td></tr>
<tr><td><b>Regional edge cache</b></td><td>A bigger cache between the origin and edge locations</td><td>Less-popular content</td></tr>
<tr><td><b>Local Zone</b></td><td>An extension of a Region in a big city</td><td>Single-digit ms latency (gaming, media)</td></tr>
<tr><td><b>Wavelength Zone</b></td><td>AWS inside a telecom <b>5G</b> network</td><td>Ultra-low-latency mobile</td></tr>
<tr><td><b>Outposts</b></td><td>AWS racks in <b>your</b> data center</td><td>Hybrid, on-prem data residency</td></tr>
</table>
<p class="tip">"Survive one data center failing" → <b>Multi-AZ</b>. "Survive a whole Region failing" → <b>Multi-Region</b>. "Deliver content faster worldwide" → <b>CloudFront / edge locations</b>.</p>`],

  ["access", "Console vs CLI vs SDK vs CloudShell", `
<table>
<tr><th></th><th>Console</th><th>CLI</th><th>SDK</th><th>CloudShell</th></tr>
<tr><td>Interface</td><td>Web GUI</td><td>Terminal commands</td><td>Code library</td><td>Terminal <b>in the browser</b></td></tr>
<tr><td>Credentials</td><td>Username + password (+MFA)</td><td>Access keys (<code>aws configure</code>)</td><td>Access keys or IAM role</td><td><b>Pre-authenticated</b> from the console</td></tr>
<tr><td>Best for</td><td>Learning, one-off tasks</td><td>Scripts and automation</td><td>Building apps that use AWS</td><td>Quick CLI use with no local install</td></tr>
<tr><td>Install?</td><td>No</td><td>Yes (local)</td><td>Yes (in project)</td><td>No. 1 GB home dir per Region, free.</td></tr>
</table>`],

  ["models", "IaaS vs PaaS vs SaaS vs FaaS, and deployment models", `
<table>
<tr><th>Model</th><th>You manage</th><th>AWS examples</th><th>Keyword</th></tr>
<tr><td>IaaS</td><td>OS and up</td><td>EC2, EBS, VPC</td><td>"full control of OS", "virtual machines"</td></tr>
<tr><td>PaaS</td><td>Code and data</td><td>Elastic Beanstalk, RDS</td><td>"just deploy code", "no OS patching"</td></tr>
<tr><td>FaaS / serverless</td><td>Function code</td><td>Lambda</td><td>"event-driven", "pay per request"</td></tr>
<tr><td>SaaS</td><td>Only your data and users</td><td>WorkMail, Chime; Gmail, Microsoft 365</td><td>"finished software", "end users"</td></tr>
</table>
<table>
<tr><th>Deployment model</th><th>Keyword</th></tr>
<tr><td>Cloud (all-in)</td><td>"everything runs in AWS"</td></tr>
<tr><td>Hybrid</td><td>"connect on-prem with cloud"</td></tr>
<tr><td>On-premises / private</td><td>"own data center with virtualization"</td></tr>
<tr><td>Community (NIST)</td><td>"shared by organisations with common concerns"</td></tr>
</table>`],

  ["concepts", "Scalability vs Elasticity vs High availability vs Fault tolerance vs Agility", `
<table>
<tr><th>Term</th><th>One-liner</th><th>Example</th></tr>
<tr><td>Scalability</td><td>Can <b>grow</b> to handle more load</td><td>Add bigger (vertical) or more (horizontal) servers</td></tr>
<tr><td>Elasticity</td><td><b>Automatically</b> grows <b>and shrinks</b> with demand</td><td>Auto Scaling adds instances at noon and removes them at night</td></tr>
<tr><td>High availability</td><td><b>Minimal downtime</b></td><td>Multi-AZ deployment</td></tr>
<tr><td>Fault tolerance</td><td><b>Zero interruption</b> even when parts fail</td><td>Redundant components active at the same time</td></tr>
<tr><td>Agility</td><td><b>Speed</b> of getting resources and experimenting</td><td>New servers in minutes</td></tr>
<tr><td>Decoupling</td><td>Failures don't cascade</td><td>An SQS queue between tiers</td></tr>
</table>
<p class="tip">NIST "rapid elasticity" (characteristic) ≈ the AWS advantage "stop guessing capacity". Measured service ≈ "trade fixed for variable expense".</p>`],

  ["security", "Security group vs Key pair vs IAM role vs Shared Responsibility", `
<table>
<tr><th>Control</th><th>Controls…</th><th>Example</th></tr>
<tr><td><b>Security group</b></td><td><b>Network traffic</b> to and from an instance (ports, sources). Stateful, allow-only.</td><td>Allow TCP 22 from my IP</td></tr>
<tr><td><b>Key pair</b></td><td><b>Logging in to the OS</b> (SSH) / decrypting the Windows password</td><td><code>ssh -i key.pem</code></td></tr>
<tr><td><b>IAM user / policy</b></td><td><b>Who can call which AWS APIs</b></td><td>Allow s3:GetObject</td></tr>
<tr><td><b>IAM role (instance profile / Lambda execution role)</b></td><td>Temporary AWS permissions for a <b>service</b></td><td>EC2 app reads S3 without stored keys</td></tr>
<tr><td><b>Bucket policy</b></td><td>Who can access a <b>specific S3 bucket</b> (resource-based)</td><td>Public read for a website</td></tr>
<tr><td><b>Block Public Access</b></td><td>A safety switch that overrides anything public</td><td>On by default</td></tr>
</table>
<p class="tip">Shared Responsibility: <b>AWS</b> = physical, hardware, hypervisor, managed-service software. <b>You</b> = data, IAM, guest OS, security groups, encryption settings. <b>Shared</b> = patch management, configuration management, training.</p>`],

  ["s3sec", "S3 encryption options compared", `
<table>
<tr><th>Option</th><th>Key owner</th><th>Pick it when…</th></tr>
<tr><td>SSE-S3</td><td>S3</td><td>Default. Simplest, free.</td></tr>
<tr><td>SSE-KMS</td><td>AWS KMS</td><td>You need <b>key-usage audit (CloudTrail)</b> and control over key permissions</td></tr>
<tr><td>SSE-C</td><td>You (sent with each request)</td><td>You must keep keys yourself but want S3 to do the encryption</td></tr>
<tr><td>Client-side</td><td>You</td><td>Data must be encrypted <b>before</b> it leaves your app</td></tr>
</table>
<p>EBS encryption also uses <b>KMS</b>. The trick to encrypt an existing EBS volume is snapshot → copy encrypted → new volume.</p>`],

  ["lifecycle", "EC2 reboot vs stop vs hibernate vs terminate", `
<table>
<tr><th></th><th>Reboot</th><th>Stop</th><th>Hibernate</th><th>Terminate</th></tr>
<tr><td>EBS root data</td><td>Kept</td><td>Kept</td><td>Kept (+ RAM image)</td><td><b>Deleted</b> by default</td></tr>
<tr><td>Instance-store data</td><td>Kept</td><td><b>Lost</b></td><td><b>Lost</b></td><td><b>Lost</b></td></tr>
<tr><td>RAM</td><td>Cleared</td><td>Cleared</td><td><b>Saved to EBS</b></td><td>Gone</td></tr>
<tr><td>Public IPv4</td><td>Same</td><td><b>Changes</b> (unless Elastic IP)</td><td><b>Changes</b></td><td>Released</td></tr>
<tr><td>Compute billing</td><td>Continues</td><td>Stops (EBS still billed)</td><td>Stops (EBS billed)</td><td>Stops</td></tr>
</table>`],

  ["caf", "CAF perspectives cheat table", `
<table>
<tr><th>Perspective</th><th>Group</th><th>Trigger words</th><th>Stakeholder</th></tr>
<tr><td>Business</td><td>Business</td><td>Business outcomes, strategy, portfolio, ROI</td><td>CEO, CFO, COO</td></tr>
<tr><td>People</td><td>Business</td><td>Culture, training, skills, leadership, org change</td><td>CHRO, HR</td></tr>
<tr><td>Governance</td><td>Business</td><td>Risk, cloud financial management, program management, benefits</td><td>CFO, CRO, CDO</td></tr>
<tr><td>Platform</td><td>Technical</td><td>Architecture, hybrid platform, CI/CD, modernise, data engineering</td><td>CTO, architects</td></tr>
<tr><td>Security</td><td>Technical</td><td>IAM, threat detection, data protection, security incident response</td><td>CISO, CCO</td></tr>
<tr><td>Operations</td><td>Technical</td><td>Monitoring/observability, incident & problem mgmt, SLAs, change & release</td><td>IT ops, SRE</td></tr>
</table>
<p>Phases: <b>Envision → Align → Launch → Scale</b>. Domains: Technology, Process, Organization, Product.</p>`],

  ["nums", "Numbers worth memorising", `
<table>
<tr><th>Fact</th><th>Value</th></tr>
<tr><td>AZs in a new Region</td><td>≥ 3</td></tr>
<tr><td>S3 durability</td><td>99.999999999% (11 nines)</td></tr>
<tr><td>S3 max object / single PUT</td><td>5 TB / 5 GB (multipart above 100 MB)</td></tr>
<tr><td>S3 minimum duration: IA / Glacier IR & Flexible / Deep Archive</td><td>30 / 90 / 180 days</td></tr>
<tr><td>Glacier Flexible: Expedited / Standard / Bulk</td><td>1–5 min / 3–5 h / 5–12 h</td></tr>
<tr><td>Deep Archive: Standard / Bulk</td><td>≤12 h / ≤48 h</td></tr>
<tr><td>gp3 baseline</td><td>3,000 IOPS, 125 MiB/s</td></tr>
<tr><td>Lambda max timeout / memory</td><td>15 min / 128 MB – 10,240 MB</td></tr>
<tr><td>Spot discount / interruption notice</td><td>up to 90% / 2 minutes</td></tr>
<tr><td>Standard RI / Convertible RI / Compute SP / EC2 Instance SP</td><td>72% / 66% / 66% / 72%</td></tr>
<tr><td>On-Demand billing</td><td>per second, 60 s minimum (Linux/Windows)</td></tr>
<tr><td>EC2 Instance Connect key lifetime</td><td>60 seconds</td></tr>
<tr><td>CloudShell storage</td><td>1 GB per Region</td></tr>
<tr><td>Instance metadata address</td><td>169.254.169.254</td></tr>
<tr><td>Ports: SSH / RDP / HTTP / HTTPS / NFS</td><td>22 / 3389 / 80 / 443 / 2049</td></tr>
<tr><td>CAF perspectives / NIST characteristics / cloud advantages</td><td>6 / 5 / 6</td></tr>
</table>`],

  ["keywords", "Exam keyword → service quick map", `
<table>
<tr><th>If the question says…</th><th>Think</th></tr>
<tr><td>virtual server, full OS control</td><td>EC2</td></tr>
<tr><td>just upload code, web app, no infrastructure management</td><td>Elastic Beanstalk</td></tr>
<tr><td>run code on an event, no servers, pay per request</td><td>Lambda</td></tr>
<tr><td>block storage for EC2</td><td>EBS</td></tr>
<tr><td>shared Linux file system, many instances</td><td>EFS</td></tr>
<tr><td>Windows file shares, SMB, Active Directory</td><td>FSx for Windows File Server</td></tr>
<tr><td>HPC / ML file system</td><td>FSx for Lustre</td></tr>
<tr><td>object storage, unlimited, static website</td><td>S3</td></tr>
<tr><td>unknown access pattern</td><td>S3 Intelligent-Tiering</td></tr>
<tr><td>archive, cheapest, 12–48 h</td><td>S3 Glacier Deep Archive</td></tr>
<tr><td>on-prem apps use cloud storage / replace tape</td><td>Storage Gateway (File / Volume / Tape)</td></tr>
<tr><td>migrate files online to S3/EFS/FSx</td><td>DataSync</td></tr>
<tr><td>central backup policy across services</td><td>AWS Backup</td></tr>
<tr><td>automate EBS snapshots</td><td>Data Lifecycle Manager</td></tr>
<tr><td>browser shell with CLI, no keys</td><td>CloudShell</td></tr>
<tr><td>low latency content worldwide</td><td>CloudFront (edge locations)</td></tr>
<tr><td>single-digit ms in a big city</td><td>Local Zones</td></tr>
<tr><td>AWS in my own data center</td><td>Outposts</td></tr>
<tr><td>cloud adoption guidance, perspectives</td><td>AWS CAF</td></tr>
<tr><td>who patches what</td><td>Shared Responsibility Model</td></tr>
</table>`]
];
