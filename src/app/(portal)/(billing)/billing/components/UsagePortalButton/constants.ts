export const pricingPlans = [
  {
    category: 'General Features',
    features: [
      {
        featureName: 'API access',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Full access to our suite of developer APIs, as well as no-code portal',
      },
      {
        featureName: 'Watermark-free',
        planDetails: ['', 'check', 'check', 'check'],
        description: 'Generate videos without a Tavus watermark',
      },
      {
        featureName: 'White-labeled APIs',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Full white-label experience (except for the Replica consent process)',
      },
      {
        featureName: 'Quickstart toolkit',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Use out of the box examples and prebuilt components to accelerate development',
      },
      {
        featureName: 'Guaranteed uptime and SLAs',
        planDetails: ['', '', '', 'check'],
        description: 'Enterprise-grade uptime & performance SLAs',
      },
    ],
  },
  {
    category: 'Replicas',
    features: [
      {
        featureName: 'Stock Replica library access',
        planDetails: [
          '25 Replicas',
          '25 Replicas',
          '100+ Replicas',
          '100+ Replicas (including custom)',
        ],
        description:
          'Access a diverse library of 100+ high-quality stock replicas for quick testing or usage',
      },
      {
        featureName: 'Replica training API',
        planDetails: ['', 'check', 'check', 'check'],
        description:
          'Train Replicas via APIs. No human in the loop workflow needed',
      },
      {
        featureName: 'Included custom Replica trainings',
        planDetails: [
          '',
          '3 Replica trainings per month',
          '7 Replica trainings per month',
          'check',
        ],
        description:
          'Generate hyperrealistic AI replicas of real-life humans from just a two minute video (includes custom voice model)',
      },
      {
        featureName: 'Pay-as-you-go Replica training overage',
        planDetails: ['', '$65/Replica', '$40/Replica', 'Scaling discounts'],
        description:
          'One-time flat fee per additional custom replica created beyond your monthly quota',
      },
      {
        featureName: 'White-labeled Replica consent',
        planDetails: ['', '', '', 'check'],
        description:
          '100% whitelabeled experience, replace Tavus branding with your own company name in the replica consent script workflow',
      },
      {
        featureName: '30+ languages',
        planDetails: ['check', 'check', 'check', 'check'],
        description: 'Create seamless AI experiences in 30+ languages',
      },
      {
        featureName: 'Alpha channel video',
        planDetails: ['check', 'check', 'check', 'check'],
        description: 'Human cutout with a transparent background',
      },
    ],
  },
  {
    category: 'Conversational Video Interface (CVI)',
    features: [
      {
        featureName: 'End-to-end conversational video pipeline',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Out of the box optimized AI pipeline with best-in-class vision, turn-taking, and rendering models, including TTS, LLM, STT, ASR, and WebRTC',
      },
      {
        featureName: 'Pipeline modularity',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Easily customize the CVI pipeline by bring your own models',
      },
      {
        featureName: 'Included CVI minutes',
        planDetails: [
          '25 mins per month',
          '100 mins per month',
          '500 mins per month',
          'Scaling discounts',
        ],
        description:
          'Allocated minutes for real-time AI-driven conversations, with additional usage billed separately. Each conversation incurs a 30-second minimum charge',
      },
      {
        featureName: 'Pay-as-you-go CVI overage',
        planDetails: ['', '$0.37/min', '$0.32/min', 'Scaling discounts'],
        description:
          'Pay per additional minute of streamed AI conversations, rounded to the nearest 6 seconds',
      },
      {
        featureName: 'Maximum concurrent streams',
        planDetails: ['1', '3', '15', 'Custom'],
        description:
          'The maximum number of concurrent CVI streams that can run at the same time',
      },
      {
        featureName: 'Maximum conversation duration',
        planDetails: ['5 mins', '20 mins', '60 mins', 'Custom'],
        description: 'The maximum length of a conversation',
      },
      {
        featureName: 'High resolution video',
        planDetails: ['1080p', '1080p', '1080p', '1080p'],
        description:
          'Delivers the highest possible fidelity via WebRTC with ultra-low latency and seamless responsiveness',
      },
      {
        featureName: 'Full-face generation',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Every pixel of the face is generated, ensuring maximum naturalness',
      },
      {
        featureName: 'Vision',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Advanced vision allowing the replica to see and respond to visual cues',
      },
      {
        featureName: 'Dynamic low latency',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'State-of-the-art turn-taking model, which dynamically adapts to speech patterns to provide <500ms utterance to utterance',
      },
      {
        featureName: 'SOTA contextual understanding',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Context aware turn taking to power truly natural conversations',
      },
      {
        featureName: 'Highest fidelity audio',
        planDetails: ['24kHz', '24kHz', '24kHz', '24kHz'],
        description: 'Crisp and clean audio fidelity',
      },
      {
        featureName: 'Bring your own voice engine',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Easily bring your own TTS engine, such as ElevenLabs, Cartesia, or PlayHT',
      },
      {
        featureName: 'Function calling',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Tools for the LLM to perform tasks beyond just text generation. Useful to integrate external APIs or services into the LLM',
      },
      {
        featureName: 'Bring your own LLM',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Easily integrate your own LLM, or modify the LLM used by the Tavus system',
      },
      {
        featureName: 'Conversation transcripts',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Automatically and instantly save a text transcription of every conversation',
      },
      {
        featureName: 'Conversation recordings',
        planDetails: ['', '', '$0.03/min', 'Scaling discounts'],
        description: 'Capture and store video recordings of conversations',
      },
      {
        featureName: 'Professionally optimized CVI Replicas',
        planDetails: ['', '', '', 'check'],
        description:
          'Finetuned Replicas specifically optimized for the most natural CVI experience',
      },
    ],
  },
  {
    category: 'Video Generation',
    features: [
      {
        featureName: 'Included video generation minutes',
        planDetails: [
          '5 mins per month',
          '10 mins per month',
          '100 mins per month',
          'Scaling discounts',
        ],
        description:
          'Allocated video generation minutes per month, with additional usage billed separately. Each conversation incurs a 30-second minimum charge',
      },
      {
        featureName: 'Pay-as-you-go video generation overage',
        planDetails: ['', '$1.10/min', '$0.90/min', 'Scaling discounts'],
        description:
          'Pay per additional minute of generated video, rounded to the nearest 6-second increment',
      },
      {
        featureName: 'Dynamically captured website backgrounds',
        planDetails: ['check', 'check', 'check', 'check'],
        description:
          'Generate screenshare-style backgrounds dynamically by just by providing a URL',
      },
      {
        featureName: 'Content moderation',
        planDetails: ['check', 'check', 'check', 'Enterprise-grade'],
        description: 'Safeguards to prevent the creation of harmful content',
      },
      {
        featureName: 'Priority compute',
        planDetails: ['', '', '', 'check'],
        description:
          'Power faster AI experiences with high-priority GPU access',
      },
    ],
  },
  {
    category: 'Support and Services',
    features: [
      {
        featureName: 'Email Support',
        planDetails: [
          'Best-effort response times',
          'Standard support',
          'Priority support',
          'Dedicated priority support',
        ],
        description:
          'Responsive human support with resolutions, and creative solutions',
      },
      {
        featureName: 'Dedicated technical support and private Slack channel',
        planDetails: ['', '', '', 'check'],
        description:
          'Hands on, use-case tailored support. Includes Private Slack channel support',
      },
      {
        featureName: 'SOC 2 and HIPAA compliance',
        planDetails: ['', '', '', 'check'],
        description:
          'Meet enterprise compliance requirements with access to SOC2, HIPPA, and compliance reports',
      },
      {
        featureName: 'Custom trained models',
        planDetails: ['', '', '', 'check'],
        description:
          'We tune models tailored to your use case for optimized performance and accuracy',
      },
      {
        featureName: 'Bespoke development and integration',
        planDetails: ['', '', '', 'check'],
        description:
          'Custom demos and solutions built with you, from development to deployment',
      },
      {
        featureName: 'Exclusive white-glove Replica production',
        planDetails: ['', '', '', 'check'],
        description:
          'White-glove service to source, film, train, and license fully custom, exclusive AI replicas tailored to your needs',
      },
      {
        featureName: 'Early access to new models',
        planDetails: ['', '', '', 'check'],
        description:
          'Get first access to new models and products early and often',
      },
    ],
  },
  {
    category: 'Lip Sync Suite (beta)',
    features: [
      {
        featureName: 'Lip Sync API',
        planDetails: ['check', 'check', 'check', 'check'],
        description: 'Generate videos with synchronized lip movements',
      },
      {
        featureName: 'Included lip sync generation minutes',
        planDetails: [
          '5 mins per month',
          '10 mins per month',
          '100 mins per month',
          'Scaling discounts',
        ],
        description: 'Monthly included minutes for lip sync generation',
      },
      {
        featureName: 'Pay-as-you-go lip sync generation overage',
        planDetails: ['', '$1.90/min', '$1.50/min', 'Scaling discounts'],
        description:
          'Additional per-minute cost after included minutes are used',
      },
      {
        featureName: 'Dubbing API',
        planDetails: ['', '', 'Coming Soon', 'check'],
        description: 'Translate and dub videos into multiple languages',
      },
      {
        featureName: 'Word Replacement API',
        planDetails: ['', '', 'check', 'check'],
        description: 'Replace specific words in existing videos',
      },
    ],
  },
];
