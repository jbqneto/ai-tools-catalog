---
name: "ONNX Runtime"
summary: "Cross-platform machine learning runtime for executing ONNX models with hardware-specific execution providers and language bindings including Java."
category: "Developer Tools"
resourceType: "Library / Framework"
aiInvolvement: "Core AI"
url: "https://onnxruntime.ai/"
repository: "https://github.com/microsoft/onnxruntime"
aliases: ["ONNXRuntime"]
tags: ["Machine learning","Inference","Java","ONNX"]
useCases: ["Serve a trained classifier or regression model from a Java service"]
capabilities: ["ONNX model execution","Java API","CPU and supported hardware acceleration"]
requirements: ["Compatible ONNX model and runtime package","Appropriate native dependencies for selected execution provider"]
limitations: ["Model export compatibility and hardware support vary; runtime inference is not evidence of model accuracy.","Validate preprocessing, metrics and performance separately."]
verification: "confirmed"
---

The [Java guide](https://onnxruntime.ai/docs/get-started/with-java.html) documents JVM inference APIs. This is useful for combining validated predictive models with generative workflows; evaluation metrics should match the task and business risk.
