/* Modules 10–11 */
M({
  id: 10, title: "Amazon S3 & Storage Classes", short: "Buckets & objects, versioning, policies, Block Public Access, encryption, lifecycle, classes",
  topics: [
    ["s3", "Buckets & objects", `
<ul>
<li><b>Amazon S3 (Simple Storage Service)</b> is <b>object storage</b>. Data is stored as <b>objects</b> inside <b>buckets</b> and accessed over HTTPS through the API, console, CLI or SDK, not mounted as a disk.</li>
<li><b>Object</b> = data + metadata + a <b>key</b> (its unique name in the bucket, e.g. <code>photos/2026/cat.jpg</code>) + a version ID. There are no real folders: "/" in the key is just a prefix.</li>
<li><b>Bucket names are globally unique</b> (3–63 characters: lowercase letters, numbers, hyphens, dots). Each bucket is created in a <b>Region</b>, and data stays there unless you replicate it.</li>
<li><b>Unlimited</b> total storage. A single object can be up to <b>5 TB</b>. A single PUT upload is limited to <b>5 GB</b>, so use <b>multipart upload</b> above that (recommended above 100 MB).</li>
<li>Designed for <b>99.999999999% (11 nines) durability</b> by storing data across at least 3 AZs (except the One Zone classes). <b>Strong read-after-write consistency.</b></li>
<li>Uses: backup and restore, data lakes, static websites, media hosting, logs, software delivery.</li>
</ul>`],
    ["ver", "Versioning", `
<ul>
<li>Keeps <b>multiple versions</b> of an object in the same bucket, protecting against <b>accidental overwrites and deletions</b>.</li>
<li>Bucket states: <b>Unversioned</b> (default) → <b>Enabled</b> → <b>Suspended</b>. Once enabled, a bucket can <b>never return to unversioned</b>, only be suspended (existing versions are kept).</li>
<li><b>Deleting</b> an object without a version ID inserts a <b>delete marker</b> as the current version, and the older versions remain. Delete the marker to "undelete" the object.</li>
<li>Each version is billed as storage. Use lifecycle rules to expire old (noncurrent) versions.</li>
<li><b>MFA Delete</b>: requires multi-factor authentication to permanently delete a version or to change the versioning state.</li>
<li>Versioning is <b>required for replication</b> and for <b>Object Lock</b>.</li>
</ul>`],
    ["pol", "Bucket policies, IAM policies & Block Public Access", `
<ul>
<li><b>Bucket policy</b>: a <b>JSON resource-based policy</b> attached to the bucket. Elements: <code>Effect</code> (Allow/Deny), <code>Principal</code> (who), <code>Action</code> (e.g. <code>s3:GetObject</code>), <code>Resource</code> (bucket/object ARN), <code>Condition</code> (e.g. source IP, HTTPS only). Can grant <b>cross-account</b> or public access.</li>
<li><b>IAM policies</b>: identity-based, attached to users and roles in your account.</li>
<li><b>ACLs</b>: legacy, and <b>disabled by default</b> (Object Ownership = Bucket owner enforced).</li>
<li>By default, all buckets and objects are <b>private</b>.</li>
<li><b>S3 Block Public Access</b>: four settings at <b>account</b> and <b>bucket</b> level (block and ignore public ACLs, block public bucket policies, restrict public buckets). <b>On by default for new buckets.</b> It <b>overrides</b> any policy or ACL that would make data public.</li>
<li>To host a public static website you must <b>turn off Block Public Access for that bucket <i>and</i> add a bucket policy</b> allowing <code>s3:GetObject</code> to everyone, or better, use CloudFront with Origin Access Control.</li>
</ul>`],
    ["s3enc", "S3 encryption", `
<table>
<tr><th>Option</th><th>Who manages the keys</th><th>Notes</th></tr>
<tr><td><b>SSE-S3</b></td><td>S3 (AES-256)</td><td><b>Default for all new objects since January 2023</b>, at no extra cost</td></tr>
<tr><td><b>SSE-KMS</b></td><td>AWS KMS (AWS managed or customer managed key)</td><td>Control over key permissions, plus an <b>audit trail of key use in CloudTrail</b></td></tr>
<tr><td>DSSE-KMS</td><td>KMS, dual-layer</td><td>Two layers of encryption for strict compliance</td></tr>
<tr><td><b>SSE-C</b></td><td>The customer provides the key with each request</td><td>AWS doesn't store the key. HTTPS is required.</td></tr>
<tr><td><b>Client-side</b></td><td>The customer encrypts before upload</td><td>Data arrives already encrypted</td></tr>
</table>
<p>In transit: use <b>HTTPS (TLS)</b>. You can enforce it with a bucket policy condition <code>aws:SecureTransport</code>.</p>`],
    ["lc", "Lifecycle rules", `
<ul>
<li>Automatically manage objects over time to <b>reduce cost</b>:</li>
<li><b>Transition actions</b>: move objects to a cheaper storage class after N days.</li>
<li><b>Expiration actions</b>: <b>delete</b> objects after N days. This can also target <b>noncurrent versions</b>, expired delete markers and incomplete multipart uploads.</li>
<li>Rules can apply to the whole bucket or be filtered by <b>prefix</b> or <b>tags</b>.</li>
</ul>
<div class="callout">Example: logs/ → Standard for 30 days → Standard-IA → Glacier Flexible Retrieval at 90 days → delete at 365 days.</div>`],
    ["cls", "Storage classes", `
<table>
<tr><th>Class</th><th>AZs</th><th>Minimum duration</th><th>Retrieval</th><th>Best for</th></tr>
<tr><td><b>S3 Standard</b> (default)</td><td>≥3</td><td>none</td><td>milliseconds, no retrieval fee</td><td>Frequently accessed data</td></tr>
<tr><td><b>S3 Intelligent-Tiering</b></td><td>≥3</td><td>none</td><td>ms (optional archive tiers are slower), <b>no retrieval fees</b></td><td><b>Unknown or changing access patterns</b>. Moves objects between tiers automatically for a small monthly monitoring fee per object.</td></tr>
<tr><td><b>S3 Standard-IA</b></td><td>≥3</td><td><b>30 days</b></td><td>ms, per-GB retrieval fee</td><td>Infrequent access that needs quick retrieval (backups, DR)</td></tr>
<tr><td><b>S3 One Zone-IA</b></td><td><b>1</b></td><td>30 days</td><td>ms, retrieval fee</td><td>Infrequent, <b>re-creatable</b> data (thumbnails, secondary backup copies). About 20% cheaper than Standard-IA. Lost if that AZ is destroyed.</td></tr>
<tr><td><b>S3 Glacier Instant Retrieval</b></td><td>≥3</td><td>90 days</td><td><b>milliseconds</b></td><td>Archives accessed about <b>once a quarter</b> that still need instant access (medical images, news media)</td></tr>
<tr><td><b>S3 Glacier Flexible Retrieval</b></td><td>≥3</td><td>90 days</td><td>minutes to hours (1–5 min / 3–5 h / 5–12 h)</td><td>Archives and backups accessed 1–2 times a year</td></tr>
<tr><td><b>S3 Glacier Deep Archive</b></td><td>≥3</td><td><b>180 days</b></td><td><b>12–48 hours</b></td><td><b>Lowest cost</b>. Long-term retention for compliance (7–10+ years), tape replacement.</td></tr>
<tr><td>S3 Express One Zone</td><td>1</td><td>none</td><td>single-digit ms</td><td>Very high-performance, latency-sensitive apps (directory buckets)</td></tr>
</table>
<p class="tip">As storage cost goes ↓ (Standard → Deep Archive), retrieval time and retrieval fees go ↑. IA and Glacier IR objects have a 128 KB minimum billable size.</p>`],
    ["feat", "Other S3 concepts: replication, Transfer Acceleration, websites, pricing", `
<ul>
<li><b>Replication</b>: <b>Cross-Region (CRR)</b> for compliance, lower latency and DR. <b>Same-Region (SRR)</b> for log aggregation and prod/test copies. <b>Requires versioning on both source and destination buckets.</b> Asynchronous, and new objects only unless you use Batch Replication.</li>
<li><b>S3 Transfer Acceleration</b>: speeds up long-distance uploads by routing through <b>CloudFront edge locations</b> and the AWS backbone.</li>
<li><b>Static website hosting</b>: serves <b>static content only</b> (HTML, CSS, JS, images; no server-side code such as PHP) with an index and error document. The website endpoint is HTTP, so put CloudFront in front for HTTPS.</li>
<li><b>Object Lock</b>: WORM retention on objects (compliance/governance). Event notifications can trigger Lambda, SQS or SNS.</li>
<li><b>Pricing</b>: storage (GB-month, by class) + requests (PUT, GET, lifecycle transitions) + retrieval fees (IA and Glacier) + <b>data transfer OUT</b>. <b>Free:</b> data transfer IN from the internet, S3 → CloudFront, and S3 → EC2 <b>in the same Region</b>. <b>Charged:</b> transfer out to the internet and <b>cross-Region</b> transfer.</li>
</ul>`]
  ],
  qs: [
    ["s3", "What type of storage is Amazon S3?", ["Block storage", "Object storage", "File storage (NFS)", "Instance store"], 1, "S3 stores data as objects in buckets, accessed through APIs and HTTP."],
    ["s3", "Which statement about S3 bucket names is TRUE?", ["They must be unique only within your account", "They must be globally unique across all AWS accounts", "They can contain uppercase letters and spaces", "They are unique per Availability Zone"], 1, "Bucket names share a global namespace, though the bucket itself lives in one Region."],
    ["s3", "What is the maximum size of a single object in Amazon S3?", ["5 GB", "160 GB", "5 TB", "Unlimited"], 2, "Objects can be up to 5 TB. A single PUT is limited to 5 GB, so use multipart upload for larger objects."],
    ["s3", "What durability is Amazon S3 Standard designed for?", ["99.9%", "99.99%", "99.999999999% (11 nines)", "100%"], 2, "S3 is designed for 11 nines of durability by storing data redundantly across several AZs."],
    ["s3", "In Amazon S3, what is an object key?", ["The KMS encryption key", "The unique name (full path) that identifies an object within a bucket", "The bucket's Region", "The IAM access key"], 1, "A key such as photos/2026/cat.jpg uniquely identifies the object in its bucket. Prefixes only look like folders."],
    ["s3", "A user uploads a new object and immediately reads it back. What does S3 return?", ["Possibly an old version for a few minutes", "The new object, because S3 provides strong read-after-write consistency", "An error until replication completes", "Nothing for 24 hours"], 1, "S3 gives strong read-after-write consistency for all PUTs and DELETEs."],
    ["ver", "Which S3 feature protects against accidental overwrites and deletions by keeping multiple variants of an object?", ["Lifecycle rules", "Versioning", "Transfer Acceleration", "Static website hosting"], 1, "Versioning preserves, retrieves and restores every version of every object."],
    ["ver", "After versioning is enabled on a bucket, which state can it move to?", ["Back to unversioned", "Suspended only", "Disabled permanently", "Deleted"], 1, "Once enabled, versioning can only be suspended, never returned to the unversioned state."],
    ["ver", "What happens when you delete an object (without giving a version ID) in a versioning-enabled bucket?", ["All versions are permanently deleted", "S3 inserts a delete marker and keeps the previous versions", "The bucket is deleted", "Versioning is suspended"], 1, "A delete marker becomes the current version. Remove the marker to restore the object."],
    ["ver", "Which feature requires multi-factor authentication before anyone can permanently delete an object version?", ["MFA Delete", "Block Public Access", "SSE-KMS", "Requester Pays"], 0, "MFA Delete adds an extra protection layer on versioned buckets."],
    ["pol", "What is an S3 bucket policy?", ["An IAM user group", "A JSON resource-based policy attached to a bucket that grants or denies access", "A lifecycle configuration", "A storage class"], 1, "Bucket policies use JSON with Effect, Principal, Action, Resource and Condition elements."],
    ["pol", "Which S3 feature, on by default for new buckets, overrides policies or ACLs that would grant public access?", ["S3 Object Lock", "S3 Block Public Access", "S3 Versioning", "S3 Inventory"], 1, "Block Public Access settings apply at account and bucket level to prevent public exposure."],
    ["pol", "By default, who can read objects in a newly created S3 bucket?", ["Everyone on the internet", "Only the bucket owner and principals explicitly granted access", "All AWS customers", "Anyone in the same Region"], 1, "Buckets and objects are private by default."],
    ["pol", "To serve a public static website directly from an S3 bucket, which TWO steps are needed?", ["Turn off Block Public Access for the bucket", "Enable MFA Delete", "Add a bucket policy allowing s3:GetObject to everyone", "Enable SSE-C", "Switch to One Zone-IA"], [0, 2], "Public website content needs Block Public Access turned off for that bucket and a bucket policy that grants public read."],
    ["s3enc", "Which encryption is applied by default to all new objects uploaded to S3?", ["No encryption", "SSE-S3 (S3-managed keys)", "SSE-C", "Client-side encryption"], 1, "Since January 2023, S3 automatically applies SSE-S3 to all new object uploads at no extra cost."],
    ["s3enc", "A company needs S3 encryption with an audit trail of key usage and control over key permissions. Which option?", ["SSE-S3", "SSE-KMS", "No encryption", "S3 Transfer Acceleration"], 1, "SSE-KMS uses AWS KMS keys, and every use of the key is logged in AWS CloudTrail."],
    ["s3enc", "With SSE-C, who manages the encryption keys?", ["Amazon S3", "AWS KMS", "The customer, who provides the key with each request", "CloudFront"], 2, "With SSE-C you supply the key, and S3 uses it but doesn't store it. HTTPS is required."],
    ["lc", "Which S3 feature automatically moves objects to cheaper storage classes or deletes them after a set number of days?", ["Lifecycle rules", "Replication", "Bucket policies", "Event notifications"], 0, "Lifecycle configurations contain transition actions and expiration actions."],
    ["lc", "A versioned bucket is filling up with old object versions. How can you delete noncurrent versions automatically after 90 days?", ["Suspend versioning", "Add a lifecycle expiration rule for noncurrent versions", "Enable Transfer Acceleration", "Use Block Public Access"], 1, "Lifecycle rules can expire noncurrent versions, delete markers and incomplete multipart uploads."],
    ["cls", "Data has unknown or changing access patterns, and the company wants automatic cost savings without retrieval fees. Which class?", ["S3 Standard", "S3 Intelligent-Tiering", "S3 One Zone-IA", "S3 Glacier Deep Archive"], 1, "Intelligent-Tiering monitors access and moves objects between tiers automatically for a small monitoring fee."],
    ["cls", "Infrequently accessed data must be retrievable in milliseconds and must survive the loss of an AZ. Which class is MOST cost-effective?", ["S3 Standard-IA", "S3 One Zone-IA", "S3 Glacier Flexible Retrieval", "S3 Standard"], 0, "Standard-IA stores data across at least 3 AZs at a lower storage cost, with a retrieval fee."],
    ["cls", "Which class is MOST cost-effective for infrequently accessed data that can easily be re-created if an AZ is lost?", ["S3 Standard", "S3 Standard-IA", "S3 One Zone-IA", "S3 Intelligent-Tiering"], 2, "One Zone-IA stores data in a single AZ for about 20% less than Standard-IA, which is fine for re-creatable data such as thumbnails."],
    ["cls", "Medical images are accessed about once a quarter but must be available in milliseconds. Which class is MOST cost-effective?", ["S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "S3 Standard", "S3 Glacier Flexible Retrieval"], 0, "Glacier Instant Retrieval is the lowest-cost class for long-lived, rarely accessed data that needs millisecond retrieval."],
    ["cls", "If you upload an object without specifying a storage class, which class is used?", ["S3 Intelligent-Tiering", "S3 Standard", "S3 Standard-IA", "S3 Glacier"], 1, "S3 Standard is the default storage class."],
    ["cls", "What is the minimum storage duration charge for S3 Standard-IA?", ["None", "30 days", "90 days", "180 days"], 1, "Standard-IA and One Zone-IA have a 30-day minimum. Glacier IR and Flexible have 90 days, and Deep Archive has 180 days."],
    ["cls", "Which S3 storage class has the LOWEST storage cost?", ["S3 Standard-IA", "S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "S3 One Zone-IA"], 2, "Deep Archive is the cheapest class, with retrieval in 12–48 hours."],
    ["feat", "What must be enabled on BOTH the source and destination buckets to use S3 Cross-Region Replication?", ["Static website hosting", "Versioning", "Transfer Acceleration", "Requester Pays"], 1, "Replication requires versioning on both the source and destination buckets."],
    ["feat", "Users around the world upload large files to a single S3 bucket and need faster long-distance transfers. Which feature?", ["S3 Transfer Acceleration", "S3 Lifecycle", "S3 Versioning", "S3 One Zone-IA"], 0, "Transfer Acceleration routes uploads through CloudFront edge locations over the AWS backbone."],
    ["feat", "Which content can S3 static website hosting serve?", ["PHP and Java server-side code", "Static files only, such as HTML, CSS, JavaScript and images", "Databases", "Docker containers"], 1, "S3 can't run server-side code. Use EC2, Elastic Beanstalk or Lambda for dynamic content."],
    ["feat", "Choose TWO S3-related costs that a customer IS charged for.", ["Uploading (transferring) data into S3 from the internet", "Lifecycle transition requests", "Transferring data from S3 to CloudFront", "Transfer from S3 to EC2 in the same Region", "Transfer from S3 in us-east-1 to EC2 in us-west-1"], [1, 4], "Data in is free, S3 → CloudFront is free, and same-Region S3 → EC2 is free. Lifecycle transition requests and cross-Region transfer are charged."],
  ]
});

M({
  id: 11, title: "S3 Glacier, Amazon EFS & AWS Storage Gateway", short: "Glacier retrieval, EFS, FSx, Storage Gateway types, DataSync, choosing storage",
  topics: [
    ["gla", "S3 Glacier storage classes & retrieval options", `
<table>
<tr><th>Class</th><th>Retrieval options & times</th><th>Minimum duration</th><th>Typical use</th></tr>
<tr><td><b>Glacier Instant Retrieval</b></td><td><b>Milliseconds</b> (like Standard-IA)</td><td>90 days</td><td>Rarely accessed data that needs instant access</td></tr>
<tr><td><b>Glacier Flexible Retrieval</b> (formerly "S3 Glacier")</td><td><b>Expedited: 1–5 minutes</b><br><b>Standard: 3–5 hours</b><br><b>Bulk: 5–12 hours (free)</b></td><td>90 days</td><td>Backups and archives where minutes to hours is acceptable</td></tr>
<tr><td><b>Glacier Deep Archive</b></td><td><b>Standard: within 12 hours</b><br><b>Bulk: within 48 hours</b></td><td>180 days</td><td>Lowest cost. Compliance retention for 7–10+ years, tape replacement.</td></tr>
</table>
<ul>
<li><b>Restoring</b> an object from Flexible or Deep Archive creates a <b>temporary copy</b> (in Standard or RRS) for the number of days you choose. The archived object stays in its Glacier class.</li>
<li>Objects usually get into Glacier classes through <b>lifecycle rules</b> or by uploading directly with that storage class.</li>
<li>The original standalone <b>S3 Glacier service</b> uses <b>vaults</b> (containers) and <b>archives</b> (objects). <b>Vault Lock</b> enforces compliance controls such as <b>WORM</b>, and once locked the policy can't be changed. (In S3 the equivalent is <b>Object Lock</b>.)</li>
<li>Data is encrypted at rest (AES-256) by default.</li>
</ul>`],
    ["efs", "Amazon EFS (Elastic File System)", `
<ul>
<li>Fully managed, serverless, <b>elastic NFS file system</b> (NFSv4.0/4.1, port <b>2049</b>) for <b>Linux</b> workloads. It <b>grows and shrinks automatically</b>, with no capacity to provision. You <b>pay only for storage used</b>.</li>
<li><b>Shared access</b>: thousands of EC2 instances, containers (ECS/EKS), Lambda functions and on-premises servers (over VPN or Direct Connect) can mount it <b>at the same time</b>.</li>
<li><b>Regional</b> (Standard) file systems store data across <b>multiple AZs</b>. <b>One Zone</b> file systems are cheaper and use a single AZ.</li>
<li>Access goes through <b>mount targets</b>: one per AZ in your VPC, each with a security group that allows NFS 2049.</li>
<li><b>Storage classes</b>: EFS Standard, <b>EFS Infrequent Access (IA)</b>, <b>EFS Archive</b>. <b>Lifecycle management</b> moves files that haven't been accessed (e.g. for 30 days) to IA and Archive automatically.</li>
<li>Throughput modes: <b>Elastic</b> (recommended), Provisioned, Bursting.</li>
<li><b>Not for Windows</b>. Windows workloads use FSx for Windows File Server.</li>
<li><b>Console demo:</b> EFS console → <i>Create file system</i> → choose VPC → (Customize: Regional or One Zone, lifecycle, throughput, mount targets per AZ with SG) → on EC2, install <code>amazon-efs-utils</code> → <code>sudo mount -t efs fs-12345678:/ /mnt/efs</code> → files written on one instance appear on all.</li>
</ul>`],
    ["fsx", "Amazon FSx overview", `
<p><b>Amazon FSx</b> provides fully managed, feature-rich <b>third-party file systems</b>:</p>
<table>
<tr><th>FSx for…</th><th>Protocols</th><th>Use case</th></tr>
<tr><td><b>Windows File Server</b></td><td><b>SMB</b>, NTFS, integrates with <b>Microsoft Active Directory</b>, DFS</td><td>Windows home directories, SharePoint, SQL Server, .NET apps</td></tr>
<tr><td><b>Lustre</b></td><td>Lustre (POSIX), <b>links to S3 buckets</b></td><td><b>HPC, machine learning</b>, video rendering, financial simulations: hundreds of GB/s, sub-millisecond latency</td></tr>
<tr><td><b>NetApp ONTAP</b></td><td><b>Multi-protocol: NFS, SMB, iSCSI</b></td><td>Migrating enterprise NAS. Snapshots, dedupe, compression. Linux, Windows and macOS clients.</td></tr>
<tr><td><b>OpenZFS</b></td><td>NFS</td><td>Migrating ZFS / Linux file servers with snapshots and clones</td></tr>
</table>`],
    ["sgw", "AWS Storage Gateway types", `
<p><b>AWS Storage Gateway</b> is a <b>hybrid cloud storage</b> service that gives <b>on-premises applications</b> access to virtually unlimited AWS cloud storage through standard protocols, with a <b>local cache</b> for low-latency access to frequently used data. It runs as a <b>VM</b> on VMware ESXi, Microsoft Hyper-V or Linux KVM, or as an <b>EC2</b> instance.</p>
<table>
<tr><th>Type</th><th>On-prem interface</th><th>Where data lives in AWS</th><th>Use case</th></tr>
<tr><td><b>S3 File Gateway</b></td><td><b>NFS / SMB</b> file shares</td><td>Files stored as <b>native objects in Amazon S3</b> (one file = one object), so S3 features (lifecycle, versioning) apply</td><td>Backups to S3, data lakes, cloud-backed file shares</td></tr>
<tr><td><b>FSx File Gateway</b></td><td><b>SMB</b></td><td><b>Amazon FSx for Windows File Server</b></td><td>Low-latency on-premises access to FSx Windows shares. <i>(No longer offered to new customers since October 2024.)</i></td></tr>
<tr><td><b>Volume Gateway</b></td><td><b>iSCSI block</b> volumes</td><td>S3, with point-in-time backups as <b>EBS snapshots</b></td><td><b>Cached volumes</b>: primary data in S3, frequently accessed data cached locally (saves on-prem storage).<br><b>Stored volumes</b>: the <b>entire dataset kept on-premises</b> for low latency, <b>asynchronously backed up</b> to S3.</td></tr>
<tr><td><b>Tape Gateway</b></td><td><b>iSCSI virtual tape library (VTL)</b></td><td>Virtual tapes in S3, archived to <b>S3 Glacier Flexible Retrieval or Deep Archive</b></td><td><b>Replace physical tape backups</b> while keeping existing backup software (Veeam, Veritas, Commvault…)</td></tr>
</table>`],
    ["ds", "AWS DataSync", `
<ul>
<li><b>AWS DataSync</b> is an <b>online</b> data transfer service that <b>automates and accelerates moving data</b> between on-premises storage and AWS, between AWS storage services, and from other clouds.</li>
<li>Sources: <b>NFS, SMB, HDFS</b>, self-managed object storage, other clouds. Destinations: <b>Amazon S3 (any class), Amazon EFS, Amazon FSx</b>.</li>
<li>Install the <b>DataSync agent</b> (a VM) near on-premises storage. AWS-to-AWS transfers need no agent.</li>
<li>Built in: <b>encryption in transit (TLS)</b>, <b>data-integrity validation</b>, scheduling, filtering, bandwidth throttling, and metadata and permissions preservation. Up to <b>10× faster</b> than open-source tools such as rsync.</li>
<li>Pricing: per GB transferred.</li>
<li>Use cases: <b>migrations</b>, replication for DR, archiving cold data, moving data for analytics.</li>
</ul>
<div class="callout"><b>DataSync vs Storage Gateway:</b> DataSync <b>moves/copies</b> data (migration or scheduled sync). Storage Gateway gives <b>ongoing hybrid access</b>, so on-premises apps keep using AWS storage every day. For <b>offline</b> petabyte-scale moves over limited bandwidth, use physical devices (AWS Snow Family).</div>`],
    ["kc", "Module knowledge check: choosing the right storage", `
<table>
<tr><th>Requirement</th><th>Service</th></tr>
<tr><td>Boot disk / database disk for one EC2 instance (block)</td><td><b>EBS</b></td></tr>
<tr><td>Fastest temporary scratch space, OK to lose</td><td><b>Instance store</b></td></tr>
<tr><td>Shared file system for many <b>Linux</b> instances across AZs (NFS)</td><td><b>EFS</b></td></tr>
<tr><td>Shared <b>Windows</b> file shares (SMB, Active Directory)</td><td><b>FSx for Windows File Server</b></td></tr>
<tr><td>HPC / ML high-performance file system with S3</td><td><b>FSx for Lustre</b></td></tr>
<tr><td>Unlimited object storage, static website, data lake, backups</td><td><b>S3</b></td></tr>
<tr><td>Cheapest long-term archive (hours to retrieve)</td><td><b>S3 Glacier Deep Archive</b></td></tr>
<tr><td>On-premises apps using cloud storage (file, volume, tape)</td><td><b>Storage Gateway</b></td></tr>
<tr><td>Migrate or sync data online into S3, EFS or FSx</td><td><b>DataSync</b></td></tr>
<tr><td>Central backup policy across services</td><td><b>AWS Backup</b></td></tr>
</table>`]
  ],
  qs: [
    ["gla", "Which S3 Glacier Flexible Retrieval option returns data in 1–5 minutes?", ["Bulk", "Standard", "Expedited", "Instant"], 2, "Expedited retrievals usually finish in 1–5 minutes. Standard takes 3–5 hours and Bulk 5–12 hours."],
    ["gla", "What is the typical time for a STANDARD retrieval from S3 Glacier Flexible Retrieval?", ["Milliseconds", "1–5 minutes", "3–5 hours", "48 hours"], 2, "Standard retrievals from Glacier Flexible Retrieval usually finish within 3–5 hours."],
    ["gla", "A company must keep compliance records for 10 years at the lowest possible cost and can wait 12–48 hours to retrieve them. Which class?", ["S3 Standard-IA", "S3 Glacier Instant Retrieval", "S3 Glacier Deep Archive", "S3 One Zone-IA"], 2, "Deep Archive is the lowest-cost class. Standard retrieval takes up to 12 hours and Bulk up to 48 hours."],
    ["gla", "What happens when you restore an object from S3 Glacier Flexible Retrieval?", ["The object permanently moves back to S3 Standard", "A temporary copy is available for the number of days you specify", "The object is deleted from Glacier", "It is emailed to you"], 1, "Restores create a temporary copy. The archived object stays in its Glacier class."],
    ["gla", "Which feature enforces a write-once-read-many (WORM) compliance policy on a Glacier vault?", ["Vault Lock", "MFA Delete", "Lifecycle rules", "Transfer Acceleration"], 0, "Glacier Vault Lock deploys and locks compliance controls such as WORM, which can't be changed once locked."],
    ["gla", "Which Glacier retrieval option is FREE but slowest for Glacier Flexible Retrieval?", ["Expedited", "Standard", "Bulk", "Instant"], 2, "Bulk retrievals (5–12 hours) have no retrieval charge in Glacier Flexible Retrieval."],
    ["gla", "Which statement BEST describes the difference between Glacier Instant Retrieval and Glacier Flexible Retrieval?", ["Instant gives millisecond access at a higher storage price; Flexible is cheaper but takes minutes to hours", "They are identical", "Flexible is faster", "Instant has no minimum storage duration"], 0, "Both have a 90-day minimum. Instant Retrieval trades a higher storage price for millisecond access."],
    ["efs", "What is Amazon EFS?", ["Block storage for one EC2 instance", "A fully managed, elastic NFS file system that many Linux instances can share across AZs", "An object store", "A tape archive"], 1, "EFS provides scalable, shared file storage that grows and shrinks automatically."],
    ["efs", "Several EC2 instances in different Availability Zones must read and write the same files at the same time. Which service fits BEST?", ["Amazon EBS gp3", "Amazon EFS", "Instance store", "S3 Glacier Deep Archive"], 1, "EFS supports concurrent access from thousands of instances across multiple AZs. EBS is single-AZ and usually single-instance."],
    ["efs", "Which protocol and port does Amazon EFS use?", ["SMB on 445", "iSCSI on 3260", "NFS on 2049", "FTP on 21"], 2, "EFS uses NFSv4. Mount-target security groups must allow TCP 2049."],
    ["efs", "Which EFS feature automatically moves files that haven't been accessed recently to a lower-cost storage class?", ["EFS lifecycle management", "EFS replication", "Mount targets", "Provisioned throughput"], 0, "Lifecycle management moves files to EFS Infrequent Access or Archive based on a policy."],
    ["efs", "How do EC2 instances in a VPC connect to an EFS file system?", ["Through an S3 endpoint", "Through EFS mount targets, one in each Availability Zone", "Through an Elastic IP", "Through CloudFront"], 1, "You create a mount target in each AZ, and instances mount the file system through the mount target in their AZ."],
    ["efs", "How is Amazon EFS (Standard, Elastic throughput) storage priced?", ["Per provisioned GB, even if empty", "Per GB actually stored, because it grows and shrinks automatically", "A fixed monthly fee", "Per mount target only"], 1, "EFS is elastic. You pay for the storage you use, not for provisioned capacity."],
    ["efs", "A team needs a shared file system for Windows EC2 instances. Why is EFS NOT the right choice?", ["EFS is too expensive", "EFS supports NFS for Linux; Windows workloads should use FSx for Windows File Server (SMB)", "EFS works in one AZ only", "EFS can't be shared"], 1, "EFS is for Linux (NFS) clients. Windows needs SMB, which FSx for Windows File Server provides."],
    ["fsx", "A company needs fully managed Windows file shares using SMB with Active Directory integration. Which service?", ["Amazon EFS", "Amazon FSx for Windows File Server", "Amazon FSx for Lustre", "Amazon S3"], 1, "FSx for Windows File Server provides native Windows file system features (SMB, NTFS, AD)."],
    ["fsx", "Which FSx option is designed for high-performance computing and machine learning workloads and integrates with Amazon S3?", ["FSx for Windows File Server", "FSx for Lustre", "FSx for OpenZFS", "FSx for NetApp ONTAP"], 1, "Lustre is a high-performance parallel file system, often linked to an S3 bucket for HPC and ML."],
    ["fsx", "A company is migrating an on-premises NetApp NAS that serves NFS, SMB and iSCSI clients. Which service is the MOST direct fit?", ["Amazon EFS", "Amazon FSx for NetApp ONTAP", "Amazon S3", "AWS Backup"], 1, "FSx for NetApp ONTAP is multi-protocol (NFS, SMB, iSCSI) with familiar ONTAP features."],
    ["sgw", "What is the purpose of AWS Storage Gateway?", ["To migrate databases", "To give on-premises applications hybrid access to virtually unlimited AWS cloud storage", "To deliver content through a CDN", "To create EC2 instances"], 1, "Storage Gateway is a hybrid cloud storage service that connects on-premises environments to AWS storage."],
    ["sgw", "On-premises applications need to save files over NFS or SMB, with the files stored as objects in Amazon S3. Which gateway?", ["Tape Gateway", "Volume Gateway", "S3 File Gateway", "FSx File Gateway"], 2, "S3 File Gateway presents a file interface and stores files as native S3 objects, with a local cache."],
    ["sgw", "A company wants iSCSI block volumes where the ENTIRE dataset stays on-premises for low latency, with asynchronous backups to AWS. Which option?", ["Volume Gateway – cached volumes", "Volume Gateway – stored volumes", "S3 File Gateway", "Tape Gateway"], 1, "Stored volumes keep all data locally and back up point-in-time snapshots to S3 asynchronously. Cached volumes keep the primary data in S3."],
    ["sgw", "A company wants to reduce on-premises storage by keeping primary block data in S3 and only frequently accessed data locally. Which option?", ["Volume Gateway – cached volumes", "Volume Gateway – stored volumes", "Tape Gateway", "DataSync"], 0, "Cached volumes store primary data in S3 and keep a local cache of hot data."],
    ["sgw", "Which Storage Gateway type replaces physical tape backups while keeping existing backup software, archiving to S3 Glacier?", ["Tape Gateway", "Volume Gateway", "S3 File Gateway", "AWS DataSync"], 0, "Tape Gateway presents a virtual tape library (VTL) and can archive tapes to Glacier Flexible Retrieval or Deep Archive."],
    ["sgw", "Which gateway gives low-latency on-premises access to Amazon FSx for Windows File Server shares?", ["S3 File Gateway", "FSx File Gateway", "Tape Gateway", "Volume Gateway"], 1, "FSx File Gateway caches frequently used data locally for FSx for Windows File Server. It's no longer offered to new customers since 2024."],
    ["sgw", "How is AWS Storage Gateway deployed on-premises?", ["As a browser extension", "As a virtual machine (VMware ESXi, Hyper-V, KVM) or as an EC2 instance", "Only as a Lambda function", "As an S3 bucket"], 1, "The gateway runs as a VM appliance in your data center, or as an EC2 instance."],
    ["ds", "A company must migrate 50 TB from an on-premises NFS server to Amazon EFS over the network, with automatic encryption and data-integrity checks. Which service?", ["AWS DataSync", "AWS Snowball Edge", "Amazon CloudFront", "S3 Transfer Acceleration"], 0, "DataSync automates and accelerates online data transfer between on-premises storage and S3, EFS or FSx."],
    ["ds", "What must be installed on-premises to use AWS DataSync with a local NFS or SMB share?", ["A DataSync agent (VM)", "AWS CLI only", "A Tape Gateway", "Nothing"], 0, "The DataSync agent reads from local storage and transfers the data securely to AWS."],
    ["ds", "What is the key difference between AWS DataSync and AWS Storage Gateway?", ["They are the same", "DataSync moves/copies data (migration, scheduled sync); Storage Gateway gives on-premises apps ongoing access to cloud storage", "Storage Gateway is only for databases", "DataSync works offline with physical devices"], 1, "Use DataSync to move data and Storage Gateway for ongoing hybrid access."],
    ["ds", "Which destinations does AWS DataSync support?", ["Amazon S3, Amazon EFS and Amazon FSx", "Only EBS volumes", "Only Amazon RDS", "Only on-premises NAS"], 0, "DataSync transfers to and from S3 (any class), EFS and all FSx file systems."],
    ["kc", "Match the storage type: block → ?, file → ?, object → ?", ["EBS, EFS, S3", "S3, EBS, EFS", "EFS, S3, EBS", "Glacier, EBS, EFS"], 0, "EBS = block volumes, EFS = shared file system, S3 = object storage."],
    ["kc", "Which storage option is temporary and loses its data when the instance is stopped or terminated?", ["Amazon EBS", "Amazon EFS", "EC2 instance store", "Amazon S3"], 2, "Instance store is ephemeral block storage physically attached to the host."],
    ["kc", "Which service is the BEST place to store static website images and backups with unlimited capacity, accessed over HTTPS?", ["Amazon EBS", "Amazon S3", "Instance store", "Amazon EFS"], 1, "S3 offers unlimited, durable object storage accessed through HTTP/S APIs."],
    ["kc", "Which storage is attached to only one EC2 instance (usually) and lives in a single Availability Zone?", ["Amazon EFS", "Amazon S3", "Amazon EBS", "Amazon FSx for Lustre"], 2, "An EBS volume is AZ-scoped and normally attached to one instance. EFS and S3 are Regional and shared."],
  ]
});
