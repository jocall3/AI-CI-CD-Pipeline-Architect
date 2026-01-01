
export enum CiCdPlatform {
    GitHubActions = 'GitHub Actions',
    GitLabCI = 'GitLab CI',
    CircleCI = 'CircleCI',
    Jenkins = 'Jenkins',
    AzureDevOps = 'Azure DevOps',
    AWSCodePipeline = 'AWS CodePipeline',
}

export enum AiModel {
    Flash = 'gemini-3-flash-preview',
    Pro = 'gemini-3-pro-preview',
}

export enum DeploymentStrategy {
    RollingUpdate = 'Rolling Update',
    BlueGreen = 'Blue/Green Deployment',
    Canary = 'Canary Deployment',
}

export enum CloudProvider {
    AWS = 'Amazon Web Services (AWS)',
    Azure = 'Microsoft Azure',
    GCP = 'Google Cloud Platform (GCP)',
    Vercel = 'Vercel',
    Kubernetes = 'Kubernetes',
}

export enum SecurityScanType {
    SAST = 'SAST',
    SCA = 'SCA',
    SecretScanning = 'Secret Scanning',
}

export interface PipelineConfig {
    platform: CiCdPlatform;
    description: string;
    model: AiModel;
    strategy: DeploymentStrategy;
    provider: CloudProvider;
    scans: SecurityScanType[];
    costOptimization: boolean;
}

export interface GenerationResult {
    config: string;
    securityInsights: string[];
    costAnalysis: string;
    complianceReport: string;
}
