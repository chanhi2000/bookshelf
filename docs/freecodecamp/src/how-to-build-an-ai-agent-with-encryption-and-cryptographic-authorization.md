---
lang: en-US
title: "How to Build an AI Agent with Encryption and Cryptographic Authorization"
description: "Article(s) > How to Build an AI Agent with Encryption and Cryptographic Authorization"
icon: iconfont icon-langchain
category:
  - Python
  - AI
  - LLM
  - LangChain
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - py
  - python
  - ai
  - artificial-intelligence
  - llm
  - large-language-models
  - langchain
  - lang-chain
head:
  - - meta:
    - property: og:title
      content: "Article(s) > How to Build an AI Agent with Encryption and Cryptographic Authorization"
    - property: og:description
      content: "How to Build an AI Agent with Encryption and Cryptographic Authorization"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-build-an-ai-agent-with-encryption-and-cryptographic-authorization.html
prev: /ai/langchain/articles/README.md
date: 2026-12-15
isOriginal: false
author:
  - name: Syed Zubeen
    url: https://freecodecamp.org/news/author/Zubeen/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/37044697-dfda-4cf5-9e71-50030ce7ec5c.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Python > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/py/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

```component VPCard
{
  "title": "LangChain > Article(s)",
  "desc": "Article(s)",
  "link": "/ai/langchain/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="How to Build an AI Agent with Encryption and Cryptographic Authorization"
  desc="AI agents can perform many different tasks. They can read documents, call APIs, query databases, invoke tools, and perform actions for users. But giving an AI agent access to sensitive data introduces"
  url="https://freecodecamp.org/news/how-to-build-an-ai-agent-with-encryption-and-cryptographic-authorization"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/37044697-dfda-4cf5-9e71-50030ce7ec5c.png"/>

AI agents can perform many different tasks. They can read documents, call APIs, query databases, invoke tools, and perform actions for users.

But giving an AI agent access to sensitive data introduces a security problem: how do you ensure that the agent only accesses information it's authorized to see? And how do you protect that information if someone gets access to the underlying storage?

In this tutorial, you'll build an AI agent from scratch that can answer questions about confidential documents while enforcing cryptographic security controls around document access.

::: note Prerequisites

Before you begin, you'll need:

- Python 3.11 or later to run the agent.
- An Anthropic API key to connect the agent to Claude.

You'll use the following Python libraries, all installed in a single step when we set up the project directory:

- **LangChain** for agent orchestration.
- **cryptography** for encryption and digital signatures.
- **PyJWT** for creating and verifying authorization tokens.
- **python-dotenv** for loading the API key from a <VPIcon icon="iconfont icon-dotenv"/>`.env` file.

:::

---

## What You Will Build

You'll build a secure document intelligence agent that lets users query confidential documents without giving the agent access beyond what it needs.

Imagine you have a collection of confidential documents containing organizational secrets, internal reports, and other sensitive information. Searching through these documents manually can be time-consuming, especially when you need to find a specific piece of information across hundreds or even thousands of files.

You decide to build an AI Agent that can help you search, retrieve, and understand this information through natural language queries. For example, you might ask the agent:

- To summarize this document.
- What are the technical constraints with the architecture of our application?
- What is the compensation offered for employees at Level 6?

```plaintext
+----------------------------+
| User asks in plain English |
+----------------------------+
              |
              |  Natural language query
              V
+----------------------------+
|          AI Agent          |
|  Plans and requests data   |
+----------------------------+
              |
              |  Request document access
              V
+----------------------------+
|       Security Layer       |
|                            |
|     1. Authentication      |
|     2. Authorization       |
|     3. Key Management      |
+----------------------------+
              |
              |  Authorized access only
              V
+----------------------------+
|     Encrypted Storage      |
|   Confidential documents   |
|          at rest           |
+----------------------------+
              |
              |  Decrypted content
              V
+----------------------------+
|          AI Agent          |
|      Process & Answer      |
|   Reasons over decrypted   |
|          content           |
+----------------------------+
              |
              |  Grounded answer
              V
+----------------------------+
|            User            |
+----------------------------+
```

The agent will help answer these questions, but how do you ensure that it only accesses information it's authorized to see? To address this, you'll also build security mechanisms into the agent by incorporating:

- AES Encryption
- Key Management
- Digital Signatures

---

## Understanding the Architecture

Before jumping into the code, let's understand how this document agent will work and what its components look like.

- The AI agent understands user requests and which tools to invoke.
- The document retrieval tool acts as the interface between the agent and the security layer.
- The key manager protects document encryption keys.
- The authorization service checks permissions and signs authorization capabilities.
- The document store stores encrypted documents and their metadata.

A typical document retrieval workflow would resemble the following flow:

1. A user submits their query to the AI agent.
2. The agent identifies the document retrieval tool it needs to invoke.
3. The doc tool then requests access to a specific document.
4. The authorization service checks whether the authenticated user is permitted to access the requested document.
5. If the user has permission, the authorization service generates a signed capability that grants the retrieval tool access to the requested document.
6. The document service verifies the capability using the trusted issuer's public key.
7. The key management service unwraps the document's Data Encryption Key.
8. The document service decrypts the document.
9. The authorized document content is returned to the agent.
10. The agent uses the content to generate a response.

![Document Retrieval Workflow](https://cdn.hashnode.com/uploads/covers/6428b68f318b4dd147313045/abaf69b4-e1d9-473f-87c9-3a10fbcf71d6.png)

In case the authorization request fails, the document service never releases the document's encryption key.

---

## Set Up the Project Directory

Create a project directory with the following structure:

```sh title="file structure"
secure-ai-agent/
├── app.py
├── agent.py
├── encryption.py
├── key_manager.py
├── authorization.py
├── document_store.py
├── document_tool.py
├── requirements.txt
└── .env
```

Next, add the following to your `requirements.txt`:

```plaintext title="requirements.txt"
langchain>=1.0
langchain-anthropic
cryptography
PyJWT
python-dotenv
```

Then install the dependencies using:

```sh
pip install -r requirements.txt
```

### Configure Your API Key

In the <VPIcon icon="iconfont icon-dotenv"/>`.env` that you just created, add:

```sh title=".env"
ANTHROPIC_API_KEY=<replace_with_your_key>
```

---

## Create Your AI Agent

You'll start by building each component one by one. So, before you dive into securing the agent, let's first get it up and running.

Add the following code to your <VPIcon icon="fa-brands fa-python"/>`agent.py` file to start building the agent:

```py title="agent.py"
from langchain.agents import create_agent
from langchain.tools import tool

DOCUMENTS = {
    "project-codex-1": """
    Project Codex uses OAuth 2.0 for API authentication.
    The backend consists of Go microservices. The deployment platform is Kubernetes.
    """,
    "project-metaverse-2": """
    Project Meta Verse uses mutual TLS for service authentication. The application
    runs on a private cloud infrastructure.
    """,
}


@tool
def read_document(document_id: str) -> str:
    """Read a document using its document ID."""

    document = DOCUMENTS.get(document_id)

    if document is None:
        return "Document not found."
    return document


agent = create_agent(
    model="anthropic:claude-sonnet-5-5",
    tools=[read_document],
    system_prompt=(
        "You are a document assistant. "
        "Use the available tools to answer questions about documents."
    ),
)
```

Once you have the agent initialized, let's now add a sample entry point that allows a user to interact with it. For that, add the following code snippet to your <VPIcon icon="fa-brands fa-python"/>`app.py`:

```py title="app.py"
from dotenv import load_dotenv
load_dotenv()

from agent import agent

def main():
    while True:
        question = input("\n Ask a question: ")
        if question.lower() in {"exit", "quit"}:
            break

        result = agent.invoke({
            "messages": [
                {"role": "user", "content": question}
            ]
        })

        print("\n Answer:")
        print(result["messages"][-1].text)

if __name__ == "__main__":
    main()
```

Let's now do a quick run and see if everything works as expected. For that run:

```sh
python app.py
```

Once it's running, try asking a sample question like:

```plaintext
What authentication mechanism does project-codex-1 use?
```

The agent will identify the relevant documents, retrieve their contents, and use that information to generate an answer. With this, your initial agent is ready. But it currently has unrestricted access to all your confidential documents. Let's now look at how you can secure it.

---

## Cryptographic Building Blocks

Let's now look at the cryptographic protections you'll use to secure your documents, safeguard their encryption keys, and control access to them.

### Encrypt Documents Using AES

To protect the documents, you'll begin by encrypting them using symmetric key cryptography. We'll implement Advanced Encryption Standard (AES) in Galois/Counter Mode (GCM).

Being a symmetric encryption algorithm, AES uses the same key to encrypt and decrypt data. GCM additionally provides an authentication layer, preventing unauthorized modifications to your documents.

An encrypted document is composed of the following components:

| S. No. | Component | Example / Size | Role | Description |
| --- | --- | --- | --- | --- |
| 1 | Document ID | `"doc-7bc391"` | Plaintext metadata, bound as AAD | Unique identifier string. Not secret, but authenticated so a ciphertext can't be swapped onto another document. |
| 2 | Version | `101` | Plaintext metadata, bound as AAD | Tracks document revisions. The version is authenticated as AAD, so modifying the version number invalidates the authentication tag. |
| 3 | Nonce | 12 bytes, random | AES-GCM input, stored with output | Random value used once per encryption. Must never repeat with the same key. Stored openly, as it's not a secret. |
| 4 | Ciphertext + Auth Tag | Encrypted bytes + 16-byte tag | AES-GCM output | The encrypted document. The tag fails verification if any byte of the ciphertext or AAD is modified. |
| 5 | Wrapped DEK | DEK encrypted by KEK | Key material | The data encryption key, encrypted with a Key Encryption Key (KEK) managed by the key manager which is used to protect document DEKs. |

Let's also understand the significance of each attribute:

- Data Encryption Key or DEK: AES-256 requires a 256-bit encryption key. You'll generate a separate key for each document.
- Nonce: GCM uses a nonce during encryption. We'll use a randomly generated 96-bit nonce.
- Additional Authenticated Data or AAD: We pass the document identifier and version as AAD. GCM authenticates this metadata without encrypting it.
- Authentication Tag: The `cryptography` library appends the authentication tag to the ciphertext. During decryption, it verifies the tag before returning plaintext.

If the ciphertext, nonce, or associated data is modified, or an incorrect key is supplied, AES-GCM authentication fails and the decryption operation raises an `InvalidTag` exception.

#### How to Implement Document Encryption

Now that you understand how AES-256-GCM works, let's implement the document encryption layer. You'll use a unique DEK for every document and use it to encrypt the document contents.

```py
import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def encrypt_document(
    plaintext: bytes,
    dek: bytes,
    document_id: str,
    version: int,
) -> dict:
    nonce = os.urandom(12)

    aad = f"{document_id}:{version}".encode()
    aesgcm = AESGCM(dek)
    ciphertext = aesgcm.encrypt(
        nonce,
        plaintext,
        aad,
    )

    return {
        "document_id": document_id,
        "version": version,
        "nonce": nonce,
        "ciphertext": ciphertext,
    }


def decrypt_document(
    encrypted_document: dict,
    dek: bytes,
) -> bytes:
    aad = (
        f"{encrypted_document['document_id']}:"
        f"{encrypted_document['version']}"
    ).encode()

    aesgcm = AESGCM(dek)

    return aesgcm.decrypt(
        encrypted_document["nonce"],
        encrypted_document["ciphertext"],
        aad,
    )
```

Let's understand a few important implementation details.

For every encryption operation, you'll generate a random 96-bit nonce. You'll also pass the document identifier and version as Additional Authenticated Data (AAD). This ensures that the encrypted document remains associated with its expected metadata.

The cryptography library automatically appends the authentication tag to the ciphertext. During decryption, AES-GCM verifies the authentication tag before returning the plaintext.

To test the encryption, let's write a small test:

```py
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from encryption import encrypt_document, decrypt_document

dek = AESGCM.generate_key(bit_length=256)
document = b"Confidential project information"

encrypted = encrypt_document(
    document,
    dek,
    "project-codex-1",
    1,
)

decrypted = decrypt_document(encrypted, dek)
assert decrypted == document
print("Encryption and decryption successful.")
```

Now try modifying the ciphertext:

```py
encrypted["ciphertext"] = (
    encrypted["ciphertext"][:-1]
    + bytes([encrypted["ciphertext"][-1] ^ 1])
)

decrypt_document(encrypted, dek)
```

The decryption operation will raise an InvalidTag exception. This demonstrates how authenticated encryption protects document integrity and authenticity.

### Envelope Encryption and Key Management

Now that you know how to secure your documents using encryption, you also need to consider how to protect the encryption keys themselves.

You don't want to store document encryption keys alongside encrypted documents in plaintext. Instead you'll use a separate Key Encryption Key (KEK) to protect each DEK. This approach is called envelope encryption.

So why do you need two separate keys? Imagine you have 1000 encrypted documents. You don't want to encrypt every document using the same key. Instead, each document gets its own DEK. A separate KEK protects those DEKs. This separation makes key rotation and key management easier.

The two encryption layers work as follows:

| Key | Purpose |
| --- | --- |
| **Data Encryption Key** (DEK) | Encrypts the actual document. |
| **Key Encryption Key** (KEK) | Encrypts the DEK. |

The document store will contain wrapped DEKs rather than plaintext encryption keys.

In a production environment, the KEK should be protected by an enterprise Key Management Server (KMS) or a Hardware Security Module (HSM).

#### How to Implement Envelope Encryption

We'll introduce a simple local key management service for this tutorial. In a production environment, this component should integrate with an enterprise Key Management Service (KMS) or Hardware Security Module (HSM). For our local implementation, you'll use a separate AES-256-GCM KEK.

The key manager will:

1. Generate or load the KEK.
2. Wrap each document's DEK using the KEK.
3. Unwrap the DEK when requested.

In this demo, the caller enforces authorization before requesting the key. In production, the KMS should verify it independently.

```py
import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM


class LocalKeyManager:

    def __init__(self, kek: bytes):
        self.kek = kek
        self.aesgcm = AESGCM(kek)

    @classmethod
    def generate(cls):
        kek = AESGCM.generate_key(bit_length=256)
        return cls(kek)

    def wrap_key(self, dek: bytes, document_id: str) -> dict:
        nonce = os.urandom(12)
        aad = document_id.encode()

        wrapped_key = self.aesgcm.encrypt(
            nonce,
            dek,
            aad,
        )

        return {
            "nonce": nonce,
            "wrapped_key": wrapped_key,
        }

    def unwrap_key(
        self,
        wrapped_key: dict,
        document_id: str,
    ) -> bytes:
        return self.aesgcm.decrypt(
            wrapped_key["nonce"],
            wrapped_key["wrapped_key"],
            document_id.encode(),
        )
```

This is a simplified local implementation. You'll keep the KEK outside the document store and load it from a protected configuration source.

Don't generate a new KEK every time the application starts. Doing so would make previously wrapped DEKs impossible to unwrap.

For the tutorial, persist the KEK securely. Never commit it to Git or put it in the agent's prompt.

You'll now have two independent encryption layers:

- DEK encrypts the document.
- KEK encrypts the DEK. The agent has access to neither key.

### Digital Signatures for Authorization

We've secured our documents via encryption and protected their encryption keys using KEKs. But there's one important question you still need to address: Who decides whether a particular document is authorized to be decrypted?

This is where authorization comes in. It issues signed authorization capabilities that another service can independently verify. For this, we'll use Ed25519, a digital signature algorithm based on the Edwards-curve Digital Signature Algorithm (EdDSA).

Ed25519 uses two keys, a **Private Key** which signs authorization capabilities and a **Public Key** which verifies those signatures. The authorization service holds the private key and the document service receives only the public key.

This allows the document service to verify authorization without possessing the ability to issue new authorization capabilities.

The signature protects the integrity of the information being authorized. Anyone who modifies the signed information invalidates the signature.

#### How to Implement Ed25519 Key Setup

Add the following snippet to <VPIcon icon="fa-brands fa-python"/>`authorization.py` to initialize the signing key pair:

```py title="authorization.py"
import time
import uuid

import jwt

from cryptography.hazmat.primitives.asymmetric.ed25519 import (
    Ed25519PrivateKey,
)


ISSUER = "authorization-service"
AUDIENCE = "document-service"


private_key = Ed25519PrivateKey.generate()
public_key = private_key.public_key()
```

This example generates a key pair when the module loads. For a real application, load the private key from a protected key store and make sure it persists across application restarts.

### Short-Lived Authorization Capabilities

An authorization capability is a statement that grants a specific subject permission to perform an operation on a resource. For example, it might contain:

- Subject: `alice`
- Resource: `project-codex-1`
- Action: `document:read`
- Audience: `document-service`
- Expiration: 7 minutes

We'll represent this information using a JSON Web Token (JWT), signed with Ed25519. JWT provides a standard format for carrying the authorization claims while Ed25519 ensures their integrity and authenticity. A sample payload looks like this:

```json
{
  "sub": "alice",
  "resource": "project-codex-1",
  "action": "document:read",
  "aud": "document-service",
  "iss": "authorization-service",
  "iat": 1883940000,
  "exp": 1883940420,
  "jti": "unique-token-id"
}
```

The `jti` claim provides a unique identifier that can be used for replay detection. This tutorial doesn't track used `jti` values, so a token can be reused until it expires.

We'll discuss replay prevention and revocation in the production considerations.

#### How to Implement Capability Issuance and Verification

Continue in <VPIcon icon="fa-brands fa-python"/>`authorization.py` by implementing capability issuance and verification, followed by the access policy that determines when a capability can be issued.

```py title="authorization.py"
def issue_capability(
    subject: str,
    resource: str,
    action: str,
) -> str:
    now = int(time.time())

    payload = {
        "sub": subject,
        "resource": resource,
        "action": action,
        "iss": ISSUER,
        "aud": AUDIENCE,
        "iat": now,
        "exp": now + 420,
        "jti": str(uuid.uuid4()),
    }

    return jwt.encode(
        payload,
        private_key,
        algorithm="EdDSA",
    )
```

Now implement the verification function:

```py
def verify_capability(
    token: str,
    expected_subject: str,
    expected_resource: str,
) -> dict:

    claims = jwt.decode(
        token,
        public_key,
        algorithms=["EdDSA"],
        issuer=ISSUER,
        audience=AUDIENCE,
        options={
            "require": [
                "sub",
                "resource",
                "action",
                "iss",
                "aud",
                "iat",
                "exp",
                "jti",
            ]
        },
    )

    if claims["sub"] != expected_subject:
        raise PermissionError("Invalid subject")

    if claims["resource"] != expected_resource:
        raise PermissionError("Invalid resource")

    if claims["action"] != "document:read":
        raise PermissionError("Invalid action")

    return claims
```

The verification process checks the signature and the token's registered claims. It also validates the subject, resource, and permitted operations.

A valid signature alone isn't enough. The application must validate every security relevant claim.

#### How to Define Access Policies

We can now sign and verify authorization capabilities. But who decides whether a user should receive one?

That responsibility belongs to the authorization service. Let's look at a simple access policy. For this, we'll define the following permissions:

| User | Document | Permission |
| --- | --- | --- |
| Alice | project-codex-1 | Read |
| Alice | project-metaverse-2 | Denied |
| Bob | project-metaverse-2 | Read |
| Bob | project-codex-1 | Denied |

Create a simple policy function:

```py
ACCESS_POLICIES = {
    "alice": {"project-codex-1"},
    "bob": {"project-metaverse-2"},
}


def is_authorized(
    subject: str,
    document_id: str,
) -> bool:

    allowed_documents = ACCESS_POLICIES.get(
        subject,
        set(),
    )

    return document_id in allowed_documents
```

#### Issuing Authorization Capabilities

Now combine the policy check with capability issuance:

```py
def authorize_document_access(
    subject: str,
    document_id: str,
) -> str:

    if not is_authorized(subject, document_id):
        raise PermissionError(
            "You are not authorized to access this document."
        )

    return issue_capability(
        subject=subject,
        resource=document_id,
        action="document:read",
    )
```

The order matters here. The authorization service checks the policy before issuing the signed capability. The LLM never gets to decide whether a user has permission to access a document.

Its role is limited to supplying the requested document identifier through the retrieval tool. The application, meanwhile, supplies the authenticated subject from its trusted request context.

In a real deployment, that identity should come from a validated authentication session or token, not from a user-provided string or an LLM-generated argument.

---

## Implement Secure Document Retrieval

We now have all the cryptographic building blocks:

1. AES-256-GCM for document encryption.
2. Envelope encryption for protecting DEKs.
3. Ed25519 for signing and verifying authorization capabilities.
4. A policy engine for deciding who can access each document.

Let's now connect all of them together. Our document retrieval service will follow a strict sequence:

```plaintext
+--------------------------------+
|  1. Receive document request   |
+--------------------------------+
                |
                V
+--------------------------------+
|  2. Obtain signed capability   |---> Not permitted: Access denied
|     from authorization service |
+--------------------------------+
                |
                V
+--------------------------------+
|  3. Verify the capability      |---> Invalid: Access denied
|     (signature + claims)       |
+--------------------------------+
                |
                V
+--------------------------------+
|  4. Check it has not expired   |---> Expired: Access denied
+--------------------------------+
                |
                V
+--------------------------------+
|  5. Unwrap the document's DEK  |
+--------------------------------+
                |
                V
+--------------------------------+
|  6. Decrypt the document       |
+--------------------------------+
                |
                V
+--------------------------------+
|  7. Return its content         |
+--------------------------------+
```

The order is important. Never unwrap the DEK before validating authorization.

### How to Authorize Document Access

The first step is to obtain a signed authorization capability for the requested document. We'll use the `authorize_document_access()` function from our authorization service.

It checks whether the authenticated subject has permission to read the requested document. If the request is authorized, it issues a short-lived signed capability. If the user doesn't have permission, the operation stops here.

### How to Unwrap Encryption Keys and Decrypt Documents

Once we have the authorization capability, we can proceed with document decryption. Here's a simplified implementation:

```py
from authorization import (
    authorize_document_access,
    verify_capability,
)
from encryption import decrypt_document


def secure_read_document(
    authenticated_subject: str,
    document_id: str,
    encrypted_document: dict,
    wrapped_dek: dict,
    key_manager,
) -> str:

    # Obtain authorization.
    capability = authorize_document_access(
        authenticated_subject,
        document_id,
    )

    # Verify the signed capability.
    claims = verify_capability(
        capability,
        expected_subject=authenticated_subject,
        expected_resource=document_id,
    )

    # Unwrap the document encryption key.
    dek = key_manager.unwrap_key(
        wrapped_dek,
        document_id,
    )

    # Decrypt the document.
    plaintext = decrypt_document(
        encrypted_document,
        dek,
    )

    return plaintext.decode("utf-8")
```

This illustrates the logical flow. A production implementation should separate the authorization issuer, document service, and key management service into independently protected components.

It should also enforce capability replay prevention. For example, the document service can atomically record each consumed jti and reject subsequent uses. A short expiration alone doesn't prevent replay during the token's validity period.

The key management service should independently verify the authorization evidence before releasing a DEK. It shouldn't blindly trust a caller simply because that caller belongs to the application.

---

## Integrate the Security Layer with LangChain

Now let's bring all the pieces together. You have a functioning agent, encrypted documents, and a cryptographic authorization mechanism.

It's time to replace the original unrestricted document retrieval tool with our secure retrieval tool. The agent should interact with documents only through this controlled interface. It should never receive the KEK, DEK, or Ed25519 private signing key.

### How to Create the Secure Document Retrieval Tool

You'll create a tool that accepts a document identifier and delegates the actual access decision to the security service.

```py
from langchain.tools import tool
from document_store import secure_read_document
import jwt
from cryptography.exceptions import InvalidTag

def create_document_tool(
    authenticated_subject: str,
    document_store,
    key_manager,
):

    @tool
    def read_document(document_id: str) -> str:
        """Read an authorized document using its document ID."""

        record = document_store.get(document_id)

        if record is None:
            return "Document not found."

        try:
            return secure_read_document(
                authenticated_subject=authenticated_subject,
                document_id=document_id,
                encrypted_document=record["encrypted"],
                wrapped_dek=record["wrapped_dek"],
                key_manager=key_manager,
            )

        except (PermissionError, jwt.InvalidTokenError, InvalidTag):
            return "Access denied."

    return read_document
```

Notice that `authenticated_subject` is supplied by the application when it creates the tool. It isn't an argument exposed to the LLM.

In a multi-user application, create the agent and its request context using the authenticated user's identity. Never reuse a user-specific tool closure across different users.

### How to Build the Secured AI Agent

With the secure retrieval tool in place, replace the contents of <VPIcon icon="fa-brands fa-python"/>`agent.py` with the following:

```py title="agent.py"
from langchain.agents import create_agent
from document_tool import create_document_tool

def build_agent(
    authenticated_subject: str,
    document_store,
    key_manager,
):
    document_tool = create_document_tool(
        authenticated_subject,
        document_store,
        key_manager,
    )

    return create_agent(
        model="anthropic:claude-sonnet-5-5",
        tools=[document_tool],
        system_prompt=(
            "You are a secure document assistant. "
            "Use the document retrieval tool to answer "
            "questions about documents. "
            "Never claim to have accessed a document "
            "unless the retrieval tool returned its content."
        ),
    )
```

The application creates the agent using an identity established by its authentication layer. When the user asks a question, LangChain decides whether to call the document retrieval tool.

Before returning any document content, the tool executes the authorization and decryption workflow. This establishes a clear separation of responsibilities:

1. **LangChain** handles reasoning and tool selection.
2. **The application** establishes user identity.
3. **The authorization** service evaluates permissions.
4. **The cryptographic** layer protects documents and encryption keys.
5. **The security boundary** doesn't depend on the LLM following its system prompt.

### How to Run the Secured Agent

To switch <VPIcon icon="fa-brands fa-python"/>`app.py` from the original agent to the secured one, make these changes:

First, replace the old `from agent import agent` import with the secured components:

```py title="app.py"
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from agent import build_agent
from encryption import encrypt_document
from key_manager import LocalKeyManager
```

Then move the `DOCUMENTS` dictionary into <VPIcon icon="fa-brands fa-python"/>`app.py`, since it no longer lives in <VPIcon icon="fa-brands fa-python"/>`agent.py`.

At startup, generate a key manager and encrypt each document with its own DEK, storing only the wrapped DEK alongside the ciphertext:

```py title="agent.py"
key_manager = LocalKeyManager.generate()

document_store = {}
for document_id, text in DOCUMENTS.items():
    dek = AESGCM.generate_key(bit_length=256)
    document_store[document_id] = {
        "encrypted": encrypt_document(text.encode(), dek, document_id, 1),
        "wrapped_dek": key_manager.wrap_key(dek, document_id),
    }
```

The plaintext DEK is thrown away once it's wrapped. Generating the KEK at startup is fine here only because the store is rebuilt in memory on every run.

Then create the agent for the signed-in user. For simplicity, you'll hardcode Alice as the authenticated subject. A real application should take this identity from a validated login session or an access token issued by its identity provider:

```py
agent = build_agent("alice", document_store, key_manager)
```

The question loop stays the same. Run `python app.py` and ask about `project-codex-1`: Alice gets the answer. Ask about `project-metaverse-2` and she gets "Access denied." Change the subject to `"bob"` and the results reverse.

---

## Production Considerations

Now that you have our documents secure, it's important to understand what these access controls protect and what they don't.

| What We Have Secured | What We Haven't Solved |
| --- | --- |
| **Data at Rest:** AES-GCM protects document contents stored in the repository. | **Prompt injection:** Encryption doesn't prevent malicious instructions inside user prompts or retrieved documents. We still need appropriate input handling, tool restrictions, and application level security controls. |
| **Data integrity:** GCM authentication detects unauthorized modifications to ciphertext and authenticated metadata. | **LLM data exposure:** Once a document is decrypted and sent to an LLM, its plaintext enters that provider's processing environment. Encryption at rest doesn't protect it during inference. |
| **Key separation:** Envelope encryption separates document encryption keys from the key that protects them. | **Key management in production:** Our local key manager is a demo implementation. A production system should use a dedicated KMS or HSM, protected key storage, access policies, and key rotation. |
| **Authorization integrity:** Ed25519 signatures protect authorization capabilities against unauthorized modification. | **Runtime compromise:** If an attacker compromises the application process while it handles plaintext or encryption keys, these controls alone can't prevent data exposure. |
| **Controlled document access:** The agent retrieves documents only through an authorization-controlled tool, scoped to the signed-in user, rather than reading the document store directly. | **Revocation:** The document service needs an appropriate online revocation or policy-checking mechanism. |

---

## Conclusion

In this walkthrough, you built a basic document-oriented AI Agent and introduced an encryption layer, along with digital signature capabilities and authorization checks to control its access to confidential documents.

As AI Agents evolve and gain access to a wider range of tools, applications, and APIs, securing their interactions and ensuring that their actions remain within authorized boundaries becomes increasingly important. Enforcing proper authorization policies and access controls is fundamental to building secure AI powered systems.

::: info

All source code files can be found at

<SiteInfo
  name="syedzubeen/DocAgent"
  desc="Contribute to syedzubeen/DocAgent development by creating an account on GitHub."
  url="https://github.com/syedzubeen/DocAgent/"
  logo="https://github.githubassets.com/favicons/favicon-dark.svg"
  preview="https://opengraph.githubassets.com/1/syedzubeen/DocAgent"/>

:::

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "How to Build an AI Agent with Encryption and Cryptographic Authorization",
  "desc": "AI agents can perform many different tasks. They can read documents, call APIs, query databases, invoke tools, and perform actions for users. But giving an AI agent access to sensitive data introduces",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/how-to-build-an-ai-agent-with-encryption-and-cryptographic-authorization.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
