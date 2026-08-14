import { CodePipeline,CodePipelineSource,ShellStep } from 'aws-cdk-lib/pipelines';
import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class CiCdE2IDemoStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'CiCdE2IDemoQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
    new CodePipeline(this, 'MyCodePipeline', {
      pipelineName: 'testMyCodePipeline',
      synth: new ShellStep('Synth', {
        input: CodePipelineSource.gitHub('eluqm/ci_cd_e2i_demo', 'main', {
          authentication: cdk.SecretValue.secretsManager('github-token2'),
        }),
        commands: ['npm ci', 
                  'npm run build', 
                  'npx cdk synth']
      }),
    });
  }
}
