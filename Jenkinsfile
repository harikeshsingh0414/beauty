pipeline {
    agent any
    
    environment {
        BUCKET_NAME = 'harikesh-beauty-site'
    }
    
    stages {
        stage('Build') {
            steps {
                echo 'Building static website...'
            }
        }
        stage('Test') {
            steps {
                echo 'Running checks...'
            }
        }
        stage('Deploy') {
            steps {
                withCredentials([aws(
                    $class: 'AmazonWebServicesCredentialsBinding',
                    credentialsId: '1523361c-a9ca-4785-9bda-c894c1b32a73',
                    accessKeyVariable: 'AWS_ACCESS_KEY_ID',
                    secretKeyVariable: 'AWS_SECRET_ACCESS_KEY'
                )]) {
                    bat 'aws s3 sync . s3://%BUCKET_NAME% --delete --exclude ".git/*" --exclude "Jenkinsfile"'
                }
            }
        }
    }

    post {
        success {
            echo 'Pipeline succeeded!'
        }
        failure {
            echo 'Pipeline failed!'
        }
    }
}
