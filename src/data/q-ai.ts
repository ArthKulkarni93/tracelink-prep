import type { CategoryId, Evidence, PracticeLink, Question } from './types'
import { link } from './links'

/* Reusable reading / practice links */
const L = {
  attention: link('Paper: Attention Is All You Need', 'https://arxiv.org/abs/1706.03762'),
  illustrated: link('The Illustrated Transformer', 'https://jalammar.github.io/illustrated-transformer/'),
  karpathyGpt: link("Karpathy: Let's build GPT (video)", 'https://www.youtube.com/watch?v=kCc8FmEb1nY'),
  karpathyTok: link("Karpathy: Let's build the GPT tokenizer (video)", 'https://www.youtube.com/watch?v=zduSFxRajkE'),
  bert: link('Paper: BERT', 'https://arxiv.org/abs/1810.04805'),
  rope: link('Paper: RoPE (RoFormer)', 'https://arxiv.org/abs/2104.09864'),
  flash: link('Paper: FlashAttention', 'https://arxiv.org/abs/2205.14135'),
  lora: link('Paper: LoRA', 'https://arxiv.org/abs/2106.09685'),
  qlora: link('Paper: QLoRA', 'https://arxiv.org/abs/2305.14314'),
  instructgpt: link('Paper: InstructGPT (RLHF)', 'https://arxiv.org/abs/2203.02155'),
  dpo: link('Paper: DPO', 'https://arxiv.org/abs/2305.18290'),
  lostMiddle: link('Paper: Lost in the Middle', 'https://arxiv.org/abs/2307.03172'),
  rag: link('Paper: RAG (Lewis et al.)', 'https://arxiv.org/abs/2005.11401'),
  hyde: link('Paper: HyDE', 'https://arxiv.org/abs/2212.10496'),
  ragas: link('Paper: RAGAS', 'https://arxiv.org/abs/2309.15217'),
  hnsw: link('Paper: HNSW', 'https://arxiv.org/abs/1603.09320'),
  react: link('Paper: ReAct', 'https://arxiv.org/abs/2210.03629'),
  judge: link('Paper: LLM-as-a-Judge (MT-Bench)', 'https://arxiv.org/abs/2306.05685'),
  effectiveAgents: link('Anthropic: Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'),
  wengAgents: link('Lilian Weng: LLM-powered agents', 'https://lilianweng.github.io/posts/2023-06-23-agent/'),
  mcp: link('Model Context Protocol docs', 'https://modelcontextprotocol.io'),
  langgraph: link('LangGraph docs', 'https://docs.langchain.com/oss/python/langgraph/overview'),
  owasp: link('OWASP Top 10 for LLM apps', 'https://owasp.org/www-project-top-10-for-large-language-model-applications/'),
  hfCourse: link('Hugging Face LLM course', 'https://huggingface.co/learn/llm-course'),
  mlcc: link('Google ML Crash Course', 'https://developers.google.com/machine-learning/crash-course'),
  sklearnEval: link('scikit-learn: model evaluation', 'https://scikit-learn.org/stable/modules/model_evaluation.html'),
  nn3b1b: link('3Blue1Brown: Neural networks', 'https://www.3blue1brown.com/topics/neural-networks'),
  mlBook: link('Chip Huyen: ML interviews book', 'https://huyenchip.com/ml-interviews-book/'),
  deepml: link('Deep-ML (ML coding practice)', 'https://www.deep-ml.com/'),
}

const ENTRY = ['job-agentic-ai']
const VALID = ['job-ml-validation']
const SDET = ['job-sdet-ai']
const SENIOR = ['job-senior-ml']

const WHY = {
  jd: 'Named explicitly in a TraceLink AI job posting for Pune (see the "From job post" links). No interview write-up has quoted it yet.',
  ml: 'Not in TraceLink write-ups. These are core ML fundamentals that any AI interview, or a deep dive into an AI project on your resume, will probe.',
  llm: 'Not in TraceLink write-ups. This is the transformer/LLM theory behind the GenAI skills TraceLink\'s AI postings ask for.',
  agents: 'Not in TraceLink write-ups. A standard follow-up to the RAG and agent skills TraceLink\'s AI postings require.',
}

type Spec = {
  id: string
  title: string
  prompt?: string
  answer: string
  practice?: PracticeLink[]
  difficulty?: Question['difficulty']
  hot?: boolean
  sources?: string[]
}

function make(category: CategoryId, evidence: Evidence, defaultSources: string[], why: string) {
  return (s: Spec): Question => ({
    category,
    evidence,
    round: 'Technical',
    prompt: s.prompt ?? s.title,
    sources: s.sources ?? defaultSources,
    why,
    ...s,
  })
}

/* ───────────────────────── ML & DEEP LEARNING ───────────────────────── */

const mlJd = make('ml', 'jd', ENTRY, WHY.jd)
const mlPrep = make('ml', 'prep', [...ENTRY, ...SENIOR], WHY.ml)

const ml: Question[] = [
  mlJd({
    id: 'ml-rl-basics',
    title: 'Reinforcement learning basics (and how RL is used with LLMs)',
    prompt:
      'Explain the RL setup – agent, environment, state, action, reward, policy – and how RL-style improvement loops are applied to language models.',
    sources: [...ENTRY, ...SENIOR],
    answer:
      'The agent observes a state, takes an action from its policy, and receives a reward; the goal is to maximise expected cumulative (discounted) reward. Key trade-off: exploration vs exploitation. Value-based methods (Q-learning) learn how good actions are; policy-gradient methods (REINFORCE, PPO) optimise the policy directly. With LLMs: RLHF trains a reward model on human preferences, then PPO tunes the LLM to maximise it with a KL penalty to stay near the base model. Lighter "RL-inspired loops": collect agent runs → score them with evals or users → keep the good trajectories as fine-tuning data or few-shot examples → repeat.',
  }),
  mlPrep({
    id: 'ml-types',
    title: 'Supervised vs unsupervised vs self-supervised learning',
    answer:
      'Supervised: labelled (x, y) pairs – classification, regression. Unsupervised: no labels – clustering, dimensionality reduction, anomaly detection. Self-supervised: labels come from the data itself – next-token prediction (GPT), masked tokens (BERT), contrastive learning. This is how LLMs pre-train on raw text. Give a supply-chain example of each: late-shipment prediction, clustering distributors, anomaly scores on scan events.',
    practice: [L.mlcc],
  }),
  mlPrep({
    id: 'ml-bias-variance',
    title: 'Bias–variance trade-off; overfitting vs underfitting',
    answer:
      'Expected error = bias² + variance + irreducible noise. High bias (underfitting): train and validation error both high → use a richer model, more features, less regularisation. High variance (overfitting): low train error, high validation error → more data, regularisation, simpler model, dropout, early stopping, data augmentation. Diagnose with learning curves.',
    practice: [L.mlcc],
  }),
  mlPrep({
    id: 'ml-regularization',
    title: 'L1 vs L2 regularisation',
    answer:
      'Both add a penalty to the loss to shrink weights. L1 (Lasso, λΣ|w|) drives some weights to exactly zero → sparse model, built-in feature selection. L2 (Ridge / weight decay, λΣw²) makes all weights small and smooth, and handles correlated features. Elastic Net mixes them. In deep learning: weight decay (AdamW), dropout, early stopping.',
  }),
  mlPrep({
    id: 'ml-leakage',
    title: 'Train / validation / test splits, cross-validation, data leakage',
    answer:
      'Train fits the model, validation tunes hyperparameters, test is touched once at the end. k-fold CV gives a more reliable estimate on small data (stratified for classes, grouped for users, time-based for time series). Leakage = information the model would not have at prediction time sneaks into training: fitting the scaler on all the data, features derived from the target, random splits on time-series data, duplicate rows across splits. Fix: fit preprocessing on train only, split by time or group.',
  }),
  mlPrep({
    id: 'ml-metrics',
    title: 'Precision, recall, F1, ROC-AUC – and when accuracy lies',
    answer:
      'Precision = TP/(TP+FP): of what I flagged, how much was right. Recall = TP/(TP+FN): of the real positives, how many I caught. F1 = their harmonic mean. ROC-AUC is threshold-free ranking quality; PR-AUC is more honest under heavy imbalance. Accuracy lies when classes are imbalanced: if 0.1% of packs are counterfeit, predicting "genuine" always scores 99.9%. For counterfeit/diversion detection, favour recall (a miss is costly) while keeping precision high enough to avoid alert fatigue, and tune the threshold for that.',
    practice: [L.sklearnEval],
  }),
  mlPrep({
    id: 'ml-imbalance',
    title: 'Handling imbalanced datasets',
    answer:
      'Stratified splits; class weights in the loss; oversample the minority (SMOTE, only on the training fold) or undersample the majority; tune the decision threshold on validation data; use PR-AUC or F1 instead of accuracy; collect more minority examples; or frame it as anomaly detection.',
  }),
  mlPrep({
    id: 'ml-linear-logistic',
    title: 'Linear vs logistic regression (why log-loss, not MSE, for classification)',
    answer:
      'Linear regression predicts a real value: minimise MSE (closed form via the normal equation, or gradient descent). Logistic regression passes a linear score through a sigmoid to get P(y=1) and minimises log-loss (binary cross-entropy). Log-loss is convex for this model and gives strong gradients when the model is confidently wrong. MSE + sigmoid is non-convex and its gradients vanish. Coefficients become log-odds.',
  }),
  mlPrep({
    id: 'ml-gradient-descent',
    title: 'Gradient descent variants and optimisers (SGD, momentum, Adam)',
    answer:
      'Update: w ← w − η∇L. Batch GD is stable but slow per step; SGD is noisy but cheap and can escape shallow minima; mini-batch is the standard. Momentum smooths updates. Adam keeps per-parameter running means of gradients and squared gradients → adaptive step sizes. AdamW decouples weight decay (the LLM default). The learning rate is the most important knob; transformers use warmup + cosine decay.',
  }),
  mlPrep({
    id: 'ml-trees',
    title: 'Decision trees, random forest vs gradient boosting',
    answer:
      'A tree splits on the feature/threshold that most reduces impurity (Gini/entropy, or variance for regression). Single trees overfit. Random forest = bagging: many deep trees on bootstrap samples and random feature subsets, averaged → lower variance. Gradient boosting (XGBoost/LightGBM/CatBoost) = shallow trees added one after another, each fitting the previous errors → lower bias. It usually wins on tabular business data (delivery delays, demand).',
  }),
  mlPrep({
    id: 'ml-kmeans-knn',
    title: 'K-means clustering and KNN',
    answer:
      'K-means: initialise k centroids (k-means++), assign each point to the nearest centroid, move each centroid to the mean of its points, repeat until stable. Choose k with the elbow method or silhouette score. Assumes roughly spherical, similar-size clusters; scale features first. KNN: no training; predict by majority vote or average of the k nearest neighbours. Needs scaling; prediction is O(n) per query unless you use an index (the same ANN idea vector databases use).',
  }),
  mlPrep({
    id: 'ml-features',
    title: 'Feature scaling, encoding and missing values',
    answer:
      'Standardise (z-score) for gradient-based models, KNN, SVM, PCA; min-max when you need a bounded range; trees do not need scaling. Categoricals: one-hot (low cardinality), target/frequency encoding or embeddings (high cardinality, e.g. product IDs). Missing values: drop, impute median/mode, add a "was-missing" flag, or use models that handle NaNs (XGBoost).',
  }),
  mlPrep({
    id: 'ml-pca',
    title: 'Curse of dimensionality and PCA',
    answer:
      'In high dimensions points become sparse and distances lose meaning, so models need far more data. PCA projects the data onto the orthogonal directions of maximum variance (eigenvectors of the covariance matrix, via SVD) and keeps enough components for ~95% of the variance. Standardise first; the components are harder to interpret.',
  }),
  mlPrep({
    id: 'ml-forecasting',
    title: 'Time-series forecasting (e.g. drug demand) – how would you approach it?',
    answer:
      'Never shuffle: train on the past, validate on the future (rolling-origin backtests). Start with baselines (last value, seasonal naive), then ARIMA/ETS, then gradient boosting on lag, rolling and calendar features, then deep models (LSTM, Temporal Fusion Transformer) if the data justifies it. Metrics: MAE, RMSE, sMAPE (MAPE breaks near zero). Mention external signals such as promotions, seasonality and outbreaks – a very TraceLink-relevant domain.',
  }),
  mlPrep({
    id: 'ml-anomaly',
    title: 'Anomaly detection – spotting suspicious supply-chain events',
    answer:
      'Statistical: z-score or IQR on metrics. Unsupervised ML: Isolation Forest, one-class SVM, autoencoder reconstruction error. Combine with domain rules – the same serial number scanned in two cities an hour apart, a "dispense" event before "ship", unusual return volumes (diversion or counterfeit signals). Evaluate with labelled incidents; tune for analyst workload.',
  }),
  mlPrep({
    id: 'dl-nn-basics',
    title: 'Neural network basics: why non-linear activations? ReLU vs sigmoid vs GELU',
    answer:
      'Each layer computes activation(Wx + b). Without non-linearities, stacked layers collapse into one linear map. Sigmoid and tanh saturate, so their gradients vanish. ReLU = max(0, x) is cheap and does not saturate for x > 0 (but can "die"). GELU / SwiGLU are smooth variants used in transformers. Use softmax at the output for multi-class, sigmoid for binary or multi-label.',
    practice: [L.nn3b1b],
  }),
  mlPrep({
    id: 'dl-backprop',
    title: 'Backpropagation; vanishing and exploding gradients',
    answer:
      'The forward pass computes the loss; backprop applies the chain rule from the output back to every weight, reusing intermediate values (reverse-mode autodiff). Vanishing gradients (deep nets, sigmoid/tanh, long RNNs): fix with ReLU-family activations, residual connections, normalisation, and good initialisation (He/Xavier). Exploding gradients: gradient clipping and lower learning rates. Transformers stay trainable at depth largely because of residuals + LayerNorm.',
    practice: [L.nn3b1b],
  }),
  mlPrep({
    id: 'dl-norm',
    title: 'BatchNorm vs LayerNorm (and why transformers use LayerNorm)',
    answer:
      'BatchNorm normalises each feature across the batch, so it depends on batch statistics: awkward for small batches, variable-length sequences and inference. LayerNorm normalises across the features of each token independently of the batch, so it is the transformer choice. Modern LLMs use pre-norm with RMSNorm (no mean-centring, cheaper).',
  }),
  mlPrep({
    id: 'dl-regularize',
    title: 'Dropout, early stopping, weight decay',
    answer:
      'Dropout zeroes activations with probability p during training (scaling the rest by 1/(1−p)) – an implicit ensemble – and is turned off at inference. Early stopping halts when validation loss stops improving. Weight decay penalises large weights. Data augmentation adds more effective data.',
  }),
  mlPrep({
    id: 'dl-cnn',
    title: 'CNNs in one minute',
    answer:
      'Convolution filters slide over the input, sharing weights across positions (translation equivariance, few parameters). Pooling or strides downsample, and the receptive field grows with depth. ResNets add skip connections so very deep nets train. Use case here: reading damaged 2D DataMatrix barcodes or inspecting packaging images.',
  }),
  mlPrep({
    id: 'dl-rnn',
    title: 'RNN / LSTM / GRU – and why transformers replaced them',
    answer:
      'RNNs carry a hidden state step by step. LSTMs add gates (input, forget, output) and a cell state so gradients survive longer; GRUs are a lighter version. Problems: they process sequentially (slow to train, cannot parallelise over time) and still struggle with very long-range dependencies. Transformers attend to all positions directly and train in parallel.',
  }),
  mlPrep({
    id: 'dl-softmax-ce',
    title: 'Softmax + cross-entropy (and numerical stability)',
    answer:
      'softmax(z)_i = e^{z_i} / Σ_j e^{z_j}; cross-entropy = −log p_true. Their combined gradient w.r.t. the logits is simply p − y. Stability: subtract max(z) before exponentiating (same result, no overflow), and use log-sum-exp for log-softmax. Frameworks fuse the two (CrossEntropyLoss takes raw logits).',
  }),
  mlPrep({
    id: 'dl-code-softmax',
    title: 'Coding: implement a numerically stable softmax (and cross-entropy) in NumPy',
    difficulty: 'Easy',
    answer:
      'def softmax(z):\n  z = z - z.max(axis=-1, keepdims=True)\n  e = np.exp(z)\n  return e / e.sum(axis=-1, keepdims=True)\n\ndef cross_entropy(logits, y):  # y = class indices\n  logp = logits - logits.max(-1, keepdims=True)\n  logp = logp - np.log(np.exp(logp).sum(-1, keepdims=True))\n  return -logp[np.arange(len(y)), y].mean()',
    practice: [L.deepml],
  }),
  mlPrep({
    id: 'dl-code-scratch',
    title: 'Coding: linear regression with gradient descent / k-means from scratch',
    difficulty: 'Medium',
    answer:
      'Linear regression: w = zeros(d); loop: pred = X@w + b; grad_w = 2/n · Xᵀ(pred − y); grad_b = 2/n · Σ(pred − y); w -= lr·grad_w; b -= lr·grad_b. K-means: pick k random points as centroids; loop: labels = argmin over ‖x − c‖² (broadcasting); new centroids = mean per label (handle empty clusters); stop when the centroids stop moving. Vectorise with NumPy, no Python loops over points.',
    practice: [L.deepml],
  }),
  mlPrep({
    id: 'dl-transfer',
    title: 'Transfer learning: feature extraction vs fine-tuning',
    answer:
      'Start from pretrained weights. Feature extraction: freeze the backbone, train a small head (little data, fast). Full fine-tuning: update everything (more data and compute, best fit). PEFT (LoRA, adapters): train a few extra parameters, a middle ground and the norm for LLMs. Use a lower learning rate for pretrained layers and watch for catastrophic forgetting.',
  }),
  mlPrep({
    id: 'py-for-ai',
    title: 'Python for AI services: GIL, threads vs asyncio vs multiprocessing, generators',
    sources: ENTRY,
    answer:
      'The GIL lets one thread run Python bytecode at a time. Threads still help for I/O-bound work; multiprocessing (or NumPy/PyTorch native code) for CPU-bound work. asyncio handles hundreds of concurrent LLM/API calls cheaply (await asyncio.gather(...), with a semaphore for rate limits). Generators/yield stream tokens to the client. Type hints + Pydantic for validating structured LLM output.',
  }),
]

/* ───────────────────────── TRANSFORMERS & LLMs ───────────────────────── */

const llmJd = make('llm', 'jd', ENTRY, WHY.jd)
const llmPrep = make('llm', 'prep', ENTRY, WHY.llm)

const llm: Question[] = [
  llmPrep({
    id: 'llm-transformer-arch',
    title: 'Explain the transformer architecture end to end',
    hot: true,
    answer:
      'Tokens → embeddings + positional information → N identical blocks, each = multi-head self-attention → add & norm → position-wise feed-forward MLP (~4× width, GELU/SwiGLU) → add & norm. The final linear layer + softmax gives next-token probabilities over the vocabulary. The original model is encoder–decoder (with cross-attention); today\'s LLMs are decoder-only with causal masking and pre-norm (RMSNorm). Why it won: full parallelism in training and direct paths between any two tokens.',
    practice: [L.attention, L.illustrated, L.karpathyGpt],
  }),
  llmPrep({
    id: 'llm-self-attention',
    title: 'Self-attention: what are Q, K, V and why divide by √d_k?',
    answer:
      'Each token is projected into a Query (what I am looking for), a Key (what I contain) and a Value (what I pass on). Attention(Q,K,V) = softmax(QKᵀ / √d_k) · V: each token\'s output is a weighted mix of all Values, weighted by query–key similarity. Dividing by √d_k keeps the dot products from growing with dimension; otherwise softmax saturates to near one-hot and gradients vanish.',
    practice: [L.illustrated, L.attention],
  }),
  llmPrep({
    id: 'llm-mha',
    title: 'Why multi-head attention?',
    answer:
      'Split d_model into h heads (d_k = d_model/h), each with its own Q/K/V projections, so different heads can attend to different relations (syntax, coreference, position). Concatenate the heads and project with W_O. The cost is about the same as one full-width head. Variants: multi-query and grouped-query attention share K/V across heads to shrink the KV cache.',
  }),
  llmPrep({
    id: 'llm-positional',
    title: 'Positional encodings: sinusoidal vs learned vs RoPE',
    answer:
      'Attention alone is permutation-invariant, so position must be injected. Sinusoidal (original): fixed sin/cos at different frequencies added to the embeddings. Learned absolute (BERT, GPT-2): a trainable vector per position, cannot exceed the trained length. RoPE (LLaMA and most modern LLMs): rotates Q and K by a position-dependent angle so their dot product depends on relative distance, and extends to longer contexts more easily. ALiBi: a linear distance bias on the attention scores.',
    practice: [L.rope],
  }),
  llmPrep({
    id: 'llm-enc-dec',
    title: 'Encoder-only vs decoder-only vs encoder–decoder (BERT vs GPT vs T5)',
    answer:
      'Encoder-only (BERT): bidirectional attention, trained with masked-token prediction – best for classification, NER and embeddings (search/RAG retrievers). Decoder-only (GPT, LLaMA, Claude): causal attention, next-token prediction – generation and general assistants. Encoder–decoder (T5, BART): the encoder reads the input and the decoder generates with cross-attention – translation and summarisation.',
    practice: [L.bert],
  }),
  llmPrep({
    id: 'llm-causal',
    title: 'Causal masking and autoregressive generation',
    answer:
      'A mask sets the attention scores to future positions to −∞ before the softmax, so token i only sees tokens ≤ i. Training is parallel across all positions (teacher forcing: predict every next token at once). Generation is sequential: sample a token, append it, run again. That is why inference latency scales with output length.',
  }),
  llmPrep({
    id: 'llm-kv-cache',
    title: 'What is the KV cache and why does it matter?',
    answer:
      'During generation the keys and values of past tokens never change, so they are cached per layer and each new token only computes its own Q/K/V and attends to the cache. That avoids recomputing the whole prefix. The cost is memory: layers × heads × seq_len × d × 2. This drives GPU memory limits, long-context cost, and tricks like GQA/MQA, PagedAttention (vLLM) and prompt caching.',
  }),
  llmPrep({
    id: 'llm-attention-cost',
    title: 'Attention is O(n²) – what does that mean and how is it mitigated?',
    answer:
      'Every token attends to every other: O(n²·d) compute and O(n²) memory for the score matrix, so doubling the context quadruples the cost. Mitigations: FlashAttention (exact; tiles the computation to avoid materialising the n² matrix in slow memory), sliding-window or sparse attention, linear-attention approximations, retrieval instead of stuffing everything into context, and KV-cache compression.',
    practice: [L.flash],
  }),
  llmPrep({
    id: 'llm-tokenization',
    title: 'Tokenization: BPE / WordPiece / SentencePiece',
    answer:
      'BPE starts from bytes/characters and repeatedly merges the most frequent adjacent pair until the vocabulary hits its target size (~32k–200k). No out-of-vocabulary words, and common words become one token. Consequences: cost and context are measured in tokens; numbers, code, IDs and non-English text use more tokens; odd failures on spelling and arithmetic. A GTIN or serial number may split into many tokens, so exact-match search (BM25) matters in RAG.',
    practice: [L.karpathyTok],
  }),
  llmJd({
    id: 'llm-decoding',
    title: 'Decoding: greedy, beam, temperature, top-k, top-p – and why outputs vary between runs',
    prompt:
      'Explain the sampling strategies. Why does an LLM give different answers to the same prompt, even at temperature 0?',
    sources: VALID,
    answer:
      'Greedy takes the argmax (deterministic, can loop or repeat). Beam search keeps the best k sequences (good for translation, bland for chat). Temperature divides the logits: T < 1 is sharper and more deterministic, T > 1 more random. Top-k samples among the k best tokens; top-p (nucleus) samples from the smallest set whose probability sums to p. Variation even at T = 0 comes from floating-point non-associativity on GPUs, batching with other requests, MoE routing, and silent model or prompt changes. So tests must assert on properties or scores, not exact strings.',
  }),
  llmJd({
    id: 'llm-training-pipeline',
    title: 'How is a chat LLM trained? Pre-training → SFT → RLHF / DPO',
    sources: [...ENTRY, ...SENIOR],
    answer:
      '1) Pre-training: next-token prediction on trillions of tokens gives the base model its knowledge. 2) Supervised fine-tuning (SFT) on instruction→response pairs makes it follow instructions. 3) Preference tuning: RLHF trains a reward model from human rankings, then PPO optimises the model against it with a KL penalty. DPO skips the reward model and optimises directly on preference pairs, which is simpler and stabler. RLAIF / Constitutional AI replace some human labels with AI feedback.',
    practice: [L.instructgpt, L.dpo],
  }),
  llmJd({
    id: 'llm-ft-vs-rag',
    title: 'Prompting vs RAG vs fine-tuning – when do you use which?',
    sources: [...ENTRY, ...SENIOR],
    answer:
      'Try prompting first (cheapest, fastest iteration). RAG when the model needs knowledge that is private, changes often, or must be cited (SOPs, regulations, partner data) – update the index, not the model. Fine-tune when you need consistent behaviour, format, tone or domain language, or a small model doing a narrow task cheaply and fast (classification, extraction, routing). Fine-tuning is a poor way to teach facts. Production systems often combine them: a fine-tuned SLM router + RAG + a strong model for reasoning.',
  }),
  llmJd({
    id: 'llm-lora',
    title: 'LoRA / QLoRA / PEFT – how does lightweight fine-tuning work?',
    prompt: 'The entry-level AI posting mentions "lightweight fine-tuning of small language models". Explain LoRA and QLoRA.',
    answer:
      'LoRA freezes the pretrained weights W and learns a low-rank update ΔW = B·A (rank r ≪ d) on chosen layers (usually the attention projections). That trains ~0.1–1% of the parameters and gives small adapter files that can be merged into W at inference (no extra latency). QLoRA loads the frozen base in 4-bit (NF4) and trains LoRA adapters on top, so a 7B–13B model fits on one GPU. Key knobs: rank r, alpha, target modules, learning rate. Evaluate on a held-out task set and check the model has not forgotten general ability.',
    practice: [L.lora, L.qlora],
  }),
  llmJd({
    id: 'llm-slm',
    title: 'Small language models (SLMs) vs large LLMs – trade-offs',
    answer:
      'SLMs (~1–8B params) bring lower latency and cost, the option to self-host (data privacy for pharma partners), and easy fine-tuning for narrow tasks (classification, extraction, routing, tool selection). LLMs bring stronger reasoning, broader knowledge and better instruction following. A common pattern: route easy, high-volume steps to a fine-tuned SLM and escalate hard ones to a frontier model.',
  }),
  llmJd({
    id: 'llm-hallucination',
    title: 'Hallucinations – why they happen, how to detect and reduce them',
    sources: [...SDET, ...ENTRY],
    hot: true,
    answer:
      'Why: the model generates plausible continuations with no built-in grounding; knowledge gaps, stale training data, ambiguous prompts and over-long context make it worse. Reduce: RAG with "answer only from the context, cite sources, say you don\'t know", constrained or structured output, tools for facts (call the API, don\'t recall), lower temperature, a verification pass. Detect: check each claim against the retrieved context (faithfulness via an NLI model or LLM judge), self-consistency across samples, citation validation. In regulated supply chains, wrong answers are compliance risks, so human review sits on high-stakes paths.',
  }),
  llmJd({
    id: 'llm-context',
    title: 'Context windows, "lost in the middle", and context optimisation',
    sources: SENIOR,
    answer:
      'Bigger context ≠ better use: models attend best to the beginning and end of the prompt and miss facts buried in the middle. Optimise: retrieve fewer, better chunks (rerank), put the key instructions and evidence at the edges, compress or summarise history, use structured state instead of raw transcripts, and cache static prefixes. Long contexts also raise cost and latency.',
    practice: [L.lostMiddle],
  }),
  llmJd({
    id: 'llm-prompting',
    title: 'Prompt engineering and structured output',
    sources: [...SDET, ...ENTRY],
    answer:
      'Clear role and task, explicit constraints, delimiters or XML tags around inputs, few-shot examples for format, step-by-step reasoning for multi-step problems, and an output contract (JSON schema / tool-forced output) validated by your code (Pydantic), with a retry on failure. Treat prompts as code: version them, test them against an eval set, and never put secrets in them.',
  }),
  llmJd({
    id: 'llm-embeddings',
    title: 'Embeddings and cosine similarity',
    answer:
      'An embedding model maps text to a dense vector so that similar meaning ≈ nearby vectors. Cosine similarity = (a·b)/(‖a‖‖b‖), i.e. the dot product of normalised vectors. Sentence embedding models (bi-encoders) power semantic search, RAG retrieval, deduplication, clustering and classification. Domain mismatch matters: general embeddings may not know that two GTINs or drug names are related, which is why hybrid search exists.',
    practice: [L.hfCourse],
  }),
  llmPrep({
    id: 'llm-inference',
    title: 'Making LLM inference cheaper/faster: quantisation, batching, caching, speculative decoding',
    answer:
      'Quantisation: fp16 → int8/int4 cuts memory and bandwidth (a 7B model drops from ~14 GB to ~4 GB) with a small quality loss (GPTQ, AWQ). Continuous batching + PagedAttention (vLLM) raise throughput. Prompt/prefix caching skips recomputing shared system prompts. Speculative decoding has a small draft model propose tokens that the big model verifies in one pass. Also: route easy calls to smaller models, cap max_tokens, stream responses.',
  }),
  llmPrep({
    id: 'llm-moe',
    title: 'Mixture of Experts (MoE)',
    answer:
      'Replace the single feed-forward block with many expert FFNs plus a router that sends each token to the top-k experts. Total parameters grow, but compute per token stays near that of a small dense model. Challenges: load balancing (auxiliary loss), memory for all the experts, and routing-induced non-determinism.',
  }),
  llmPrep({
    id: 'llm-code-attention',
    title: 'Coding: implement scaled dot-product (causal) self-attention',
    difficulty: 'Medium',
    answer:
      'def attention(x, Wq, Wk, Wv, causal=True):\n  Q, K, V = x@Wq, x@Wk, x@Wv          # (n, d)\n  s = Q @ K.T / np.sqrt(K.shape[-1])   # (n, n)\n  if causal: s = np.where(np.triu(np.ones_like(s), 1) == 1, -np.inf, s)\n  w = softmax(s)                       # row-wise, stable\n  return w @ V\nThen explain the shapes, extend to multi-head (reshape to (h, n, d/h)), and state the complexity: O(n²d).',
    practice: [L.karpathyGpt, L.deepml],
  }),
]

/* ───────────────────────── RAG & AGENTIC AI ───────────────────────── */

const agJd = make('agents', 'jd', ENTRY, WHY.jd)
const agPrep = make('agents', 'prep', ENTRY, WHY.agents)

const agents: Question[] = [
  agJd({
    id: 'rag-what',
    title: 'What is RAG and why use it instead of just asking the LLM?',
    answer:
      'Retrieval-Augmented Generation: at query time, retrieve the most relevant documents from your own data and put them in the prompt, so the model answers grounded in them. Wins: private and up-to-date knowledge without retraining, citations/traceability, fewer hallucinations, access control applied at retrieval. Costs: retrieval quality becomes the bottleneck ("garbage in, garbage out"), extra latency, and chunking/index upkeep.',
    practice: [L.rag],
  }),
  agJd({
    id: 'rag-pipeline',
    title: 'Walk through a production RAG pipeline end to end',
    hot: true,
    answer:
      'Offline: ingest (parse PDF/HTML/DB, clean) → chunk (keep metadata: doc, section, page, tenant, date) → embed → index (vector + keyword) → refresh incrementally. Online: query → (rewrite / expand) → hybrid retrieve top-k with metadata and permission filters → rerank to the top few → assemble the prompt (instructions + chunks + "cite sources, say if unknown") → generate → validate citations and format → log the trace. Then evaluate retrieval and answers separately (see the eval cards).',
    practice: [L.rag],
  }),
  agJd({
    id: 'rag-chunking',
    title: 'Chunking strategies and chunk-size trade-offs',
    answer:
      'Fixed token windows with overlap (simple baseline); recursive splitting on structure (headings → paragraphs → sentences); semantic chunking (split where the topic shifts); table- and code-aware parsing. Small chunks are precise but lose context; large chunks keep context but add noise and cost. 200–800 tokens is typical. Parent–child: retrieve small chunks, then pass their larger parent section to the LLM. Always store metadata for citations and filtering.',
  }),
  agJd({
    id: 'rag-vector-db',
    title: 'Vector databases and ANN indexes (HNSW, IVF)',
    answer:
      'Exact nearest-neighbour search is O(n·d) per query, which is too slow at millions of chunks. Approximate NN: HNSW (layered proximity graph – fast and high-recall, memory-heavy), IVF (cluster the vectors, search only the nearest clusters), PQ (compress vectors). Tune recall vs latency (ef/nprobe). Options: pgvector (Postgres – great if you already run Postgres), FAISS (library), OpenSearch, Pinecone, Qdrant, Weaviate, Milvus. Metadata filtering + multi-tenancy matter as much as raw speed.',
    practice: [L.hnsw],
  }),
  agJd({
    id: 'rag-hybrid',
    title: 'Hybrid search (BM25 + dense) and Reciprocal Rank Fusion',
    answer:
      'Dense embeddings catch paraphrases but miss exact tokens; BM25 catches exact terms – product codes, GTINs, lot numbers, drug names, error codes – everywhere in supply-chain data. Run both, then merge with Reciprocal Rank Fusion: score(d) = Σ 1/(k + rank_i(d)), k ≈ 60 (no score calibration needed), or with a weighted sum of normalised scores. Then rerank.',
  }),
  agJd({
    id: 'rag-rerank',
    title: 'Reranking: bi-encoder vs cross-encoder',
    answer:
      'A bi-encoder embeds the query and documents separately – fast and indexable, used for first-stage retrieval. A cross-encoder reads (query, document) together and outputs a relevance score – much more accurate, too slow to run over the whole corpus. Standard: retrieve the top 50–100 cheaply, cross-encode them, keep the top 3–8 for the prompt. LLM-based rerankers are another option.',
  }),
  agJd({
    id: 'rag-eval',
    title: 'How do you evaluate a RAG system?',
    sources: [...ENTRY, ...VALID],
    answer:
      'Separate the two stages. Retrieval: build a labelled set of query → relevant chunks; measure recall@k (is the answer reachable at all?), precision@k, MRR, nDCG. Generation: faithfulness/groundedness (every claim supported by the retrieved context), answer relevance, correctness against a reference, citation accuracy, refusal when the answer is not in the docs. Tools: RAGAS-style metrics, LLM-as-judge calibrated on human labels. Run it as a regression suite on every change to chunking, embeddings, prompts or model.',
    practice: [L.ragas],
  }),
  agJd({
    id: 'rag-advanced',
    title: 'Advanced RAG techniques',
    sources: SENIOR,
    answer:
      'Query rewriting and multi-query expansion; HyDE (embed a hypothetical answer instead of the question); metadata or self-query filters; parent-document and sentence-window retrieval; contextual compression; agentic RAG (the model decides whether, what and how many times to retrieve); GraphRAG / knowledge graphs for multi-hop questions ("which distributors received lots from plant X that were recalled?"); citation enforcement.',
    practice: [L.hyde],
  }),
  agJd({
    id: 'agent-what',
    title: 'What is an AI agent? Agent vs workflow – when would you NOT use an agent?',
    answer:
      'Workflow: your code fixes the steps and calls the LLM at defined points – predictable, cheap, testable. Agent: the LLM decides its next step in a loop – choosing tools, observing results, and stopping when the goal is met. Use agents only for open-ended tasks where you cannot hard-code the path; they add latency, cost, compounding errors and testing difficulty. Start simple (one call → chain → workflow) and add autonomy only where it pays off.',
    practice: [L.effectiveAgents, L.wengAgents],
  }),
  agJd({
    id: 'agent-tool-calling',
    title: 'How does tool / function calling work?',
    hot: true,
    answer:
      'You send the model tool definitions (name, description, JSON-schema parameters). Instead of text, the model can return a structured call, e.g. get_shipment_status({"id": "…"}). Your code validates the arguments, executes the tool, and sends the result back as a tool message; repeat until the model answers. The model never executes anything itself. Good tools: clear names and descriptions, narrow scope, typed inputs, informative errors, idempotent, least privilege.',
    practice: [L.effectiveAgents],
  }),
  agJd({
    id: 'agent-react',
    title: 'The agent loop: plan → act (tool) → observe → iterate (ReAct)',
    sources: [...VALID, ...ENTRY],
    answer:
      'ReAct interleaves reasoning ("I need the lot\'s ship events") with actions (a tool call) and observations (the tool result), looping until done. Guardrails: a max-steps or token budget, detecting repeated identical calls, validating arguments before execution, a clear termination condition, and escalation to a human on low confidence. Failure modes to test: infinite loops, wrong tool, hallucinated arguments, ignoring tool errors.',
    practice: [L.react],
  }),
  agJd({
    id: 'agent-multi',
    title: 'Multi-agent patterns: routing, orchestrator–workers, parallelisation, evaluator–optimiser',
    answer:
      'Prompt chaining (fixed sequence with checks between steps); routing (classify the request, then send it to a specialised prompt or model); parallelisation (split into independent subtasks, or vote across samples); orchestrator–workers (a planner breaks the task down, workers execute, the orchestrator merges); evaluator–optimiser (generate → critique → refine); supervisor/hierarchical agents with hand-offs. Trade-off: each extra agent adds coordination overhead, cost and failure points, so share state explicitly and log every hand-off.',
    practice: [L.effectiveAgents],
  }),
  agJd({
    id: 'agent-memory',
    title: 'Agent memory and state for long-running workflows',
    sources: SENIOR,
    answer:
      'Short-term: the context window – trim or summarise the conversation history. Long-term: facts and past episodes stored in a DB or vector store and retrieved when relevant. Working state: an explicit, typed state object (task, step, collected data, pending approvals) persisted with checkpoints so a workflow can pause for human approval and resume after crashes (e.g. LangGraph checkpointers). Keep state structured rather than replaying raw transcripts.',
  }),
  agJd({
    id: 'agent-frameworks',
    title: 'Agent frameworks: LangGraph vs AutoGen vs CrewAI vs Semantic Kernel (or none)',
    sources: SENIOR,
    answer:
      'LangGraph: agents as a graph/state machine with cycles, checkpoints and human-in-the-loop – good for controlled production workflows. AutoGen: conversation-based multi-agent setups. CrewAI: role-based "crews" for quick prototypes. Semantic Kernel: Microsoft\'s SDK with plugins and planners, with Java support (relevant at a Java shop). Plain SDK + your own loop is often simplest for one agent. Know one framework deeply and be able to say when a framework is overkill.',
    practice: [L.langgraph],
  }),
  agPrep({
    id: 'agent-mcp',
    title: 'What is MCP (Model Context Protocol)?',
    answer:
      'An open protocol that standardises how applications expose tools, resources (data) and prompts to LLM clients, over a client–server JSON-RPC connection. Write a tool server once (e.g. "shipment-tracking MCP server") and any MCP-capable client or agent can use it. It decouples integrations from the model or app – like USB-C for AI tools. Security: authenticate servers, scope permissions, treat tool output as untrusted.',
    practice: [L.mcp],
  }),
  agJd({
    id: 'agent-testing',
    title: 'How do you test a non-deterministic multi-agent system?',
    sources: [...VALID, ...SDET, ...ENTRY],
    hot: true,
    answer:
      'This is almost verbatim from TraceLink\'s validation posting. 1) Golden datasets: representative inputs + expected outcomes or rubrics. 2) Assert on properties, not exact strings: schema validity, required facts present, numbers correct, semantic similarity, LLM-as-judge with a rubric. 3) Mock tools and dependencies to isolate agent logic, and record/replay real scenarios. 4) Trajectory checks: right tools, right order, valid arguments, retries and fallbacks taken. 5) Run each case N times and track the pass rate (flakiness is a metric). 6) Low temperature and fixed seeds where possible. 7) Wire it into CI so every prompt, model or tool change runs the regression suite.',
  }),
  agJd({
    id: 'agent-judge',
    title: 'LLM-as-a-judge: how to use it and its pitfalls',
    sources: [...VALID, ...SDET],
    answer:
      'A strong model grades outputs against a clear rubric (pairwise comparison or 1–5 scores with reasons). Calibrate it against a human-labelled sample and track agreement. Biases: position (swap the order and average), verbosity (prefers longer answers), self-preference (prefers its own model family), leniency. Use it to scale evaluation, not as the only source of truth on high-stakes cases.',
    practice: [L.judge],
  }),
  agJd({
    id: 'agent-metrics',
    title: 'Which metrics would you track for an LLM/agent application?',
    sources: SDET,
    answer:
      'From TraceLink\'s SDET posting: accuracy, relevance, latency, robustness. Add task success rate, faithfulness, tool-call accuracy, consistency across runs, refusal correctness, p50/p95 latency and time-to-first-token, cost per task (tokens), escalation-to-human rate, and user feedback. Robustness = how scores hold up under paraphrases, typos, adversarial or injected inputs, and long or messy documents.',
  }),
  agJd({
    id: 'agent-regression',
    title: 'Regression testing when you change a prompt or upgrade the model',
    sources: [...VALID, ...ENTRY],
    answer:
      'Version prompts, tools and model IDs together like code. On every change, run the golden suite and compare against the baseline (scores and pass rates, with confidence intervals because outputs are noisy). Gate merges on no significant regression. Shadow or canary in production, then monitor quality drift and feed real failures back into the golden set.',
  }),
  agJd({
    id: 'agent-safety',
    title: 'Guardrails: prompt injection, data leakage, unsafe actions',
    sources: [...VALID, ...SENIOR],
    answer:
      'Prompt injection: direct (the user tries to override instructions) and indirect (instructions hidden in retrieved documents, emails or tool outputs). Treat all external content as data, never as instructions. Data leakage: PII or secrets in prompts and logs, cross-tenant leaks in RAG (filter by tenant at retrieval), training-data exposure. Controls: input/output validation, schema and allow-lists, least-privilege tools, human approval for irreversible actions (shipping, recalls), rate limits, red-teaming. Reference: OWASP Top 10 for LLM apps.',
    practice: [L.owasp],
  }),
  agJd({
    id: 'agent-observability',
    title: 'Observability for agents: tracing, auditing, monitoring',
    sources: [...SENIOR, ...VALID],
    answer:
      'Trace every run as spans (LLM call, retrieval, tool call) with inputs, outputs, tokens, latency, cost, model and prompt version – OpenTelemetry, LangSmith or Langfuse. Keep audit logs of prompts and tool actions (who/what/when, essential in regulated industries). Dashboards: success rate, failure categories, latency, cost, drift. Sample and review failing traces weekly and turn them into eval cases.',
  }),
  agJd({
    id: 'agent-reliability',
    title: 'Retries, fallbacks, timeouts and idempotent tools',
    sources: VALID,
    answer:
      'Timeouts on every LLM and tool call. Retry transient errors (429/5xx) with exponential backoff + jitter. Fallback to another model or provider, or a simpler path. Circuit breakers. Make side-effecting tools idempotent (idempotency keys) so a retry never ships twice or files a duplicate report. Cap steps and budget. Degrade gracefully and escalate to a human on repeated failure. Test each of these paths explicitly – the posting lists "retry/fallback behaviour".',
  }),
  agJd({
    id: 'agent-event-driven',
    title: 'Event-driven agents (Kafka / SQS / EventBridge)',
    answer:
      'Agents subscribe to business events (shipment delayed, serial mismatch at receiving, recall issued), act, and emit new events – decoupled, scalable and replayable. Challenges: at-least-once delivery means duplicate events → idempotent handlers; ordering per key (partition by shipment or lot); back-pressure and dead-letter queues; correlation IDs to trace a case across agents.',
  }),
  agJd({
    id: 'agent-governance',
    title: 'Running AI agents in a regulated industry (pharma) – governance',
    sources: [...SENIOR, 'tl-opus-agents'],
    answer:
      'TraceLink markets OPUS Agents as "governed". Expect: full audit trail of each decision and the data behind it; role-based permissions per agent; human approval gates for high-impact actions; deterministic rule checks for compliance-critical logic (e.g. DSCSA verification), with the LLM only for judgment and summarisation; versioned and validated prompts and models; explainable outputs with citations; data residency and PII controls.',
  }),
  agJd({
    id: 'agent-design-exception',
    title: 'Design: an agent that resolves supply-chain exceptions',
    prompt:
      'Design an agent that handles events like "shipment delayed" or "serial number mismatch at receiving" – investigating, proposing a fix, and acting where safe.',
    difficulty: 'Hard',
    answer:
      'Trigger: an event from a queue. Context gathering via tools: shipment-status API, EPCIS event history for the serials, inventory, partner directory, SOP retrieval (RAG). Reasoning: classify the root cause (data error vs physical issue vs suspected counterfeit) with confidence. Action: auto-execute low-risk fixes (correct a data mapping, notify the partner); require human approval for high-risk ones (quarantine a lot, file a report). Everything is logged with citations. State is checkpointed for multi-day cases. Evaluate by replaying historical incidents; metrics are resolution accuracy, time-to-resolve, escalation rate and cost.',
  }),
  agJd({
    id: 'agent-design-rag-assistant',
    title: 'Design: a RAG assistant over SOPs and regulatory documents (e.g. DSCSA)',
    difficulty: 'Medium',
    answer:
      'Ingestion of PDFs/SOPs with structure-aware chunking and metadata (version, effective date, region). Hybrid retrieval + reranking, filters on access rights and document version, an answer with mandatory citations and "not found" behaviour. A feedback button feeds the eval set. Freshness: re-index on document change and retire superseded versions. Eval: golden Q&A from compliance SMEs, faithfulness ≥ threshold before release.',
  }),
  agJd({
    id: 'agent-opus',
    title: 'What are TraceLink\'s OPUS Agents / "agentic orchestration"?',
    sources: ['tl-opus-agents', ...ENTRY],
    hot: true,
    answer:
      'From TraceLink\'s announcements: Agentic Orchestration was unveiled at FutureLink Barcelona (Oct 2025), built on the OPUS platform. OPUS Agents launched in April 2026 as no-code, governed enterprise AI agents that carry out work across the end-to-end supply network, alongside human teams as digital teammates. A FutureLink session described an Intention–Objective–Task–Decision (IOTD) framework for trustworthy agent behaviour. Use this in "Why TraceLink?" and connect it to your own agent or RAG projects.',
  }),
  agJd({
    id: 'agent-project-deepdive',
    title: 'Deep dive: walk me through YOUR AI / LLM project',
    prompt:
      'TraceLink interviews always deep-dive one resume project. If yours is an AI project, expect these follow-ups.',
    sources: ['gfg-2024-nov', 'lc-2021', 'gd-sde-intern', ...ENTRY],
    hot: true,
    answer:
      'Have crisp answers ready: the problem and why an LLM (vs rules or classic ML); model choice and cost per request; prompt design; RAG specifics (parser, chunk size, embedding model, k, reranker, why); how you evaluated (dataset size, metrics, numbers before/after); how you handled hallucinations and failures; latency and cost optimisations; security (keys, injection); what broke in testing; what you would do next. Draw the architecture. Numbers beat adjectives.',
  }),
]

export const aiQuestions: Question[] = [...ml, ...llm, ...agents]
