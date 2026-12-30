pipeline {
    agent any
    
    environment {
        BUCKET_NAME = 'harikesh-beauty-site'
    }
    
    stages {
        stage('Checkout') {
            steps {
                //git 'https://github.com/harikeshsingh0414/beauty/tree/Production' 
                checkout scm
            }
        }
        stage('Build') {
            steps {
                echo 'Building the application...'
                // Replace with your build command, e.g., sh 'npm install' or sh 'mvn clean package'
            }
        }
        stage('Test') {
            steps {
                echo 'Running tests...'
                // Replace with your test command, e.g., sh 'npm test' or sh 'mvn test'
            }
        }
        stage('Deploy') {
            steps {
                withCredentials([aws(credentialsId: '1523361c-a9ca-4785-9bda-c894c1b32a73', accessKeyVariable: 'AKIAQN3MS77O7XLCANA3', secretKeyVariable: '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')]) {
                    bat "aws s3 sync . s3://%harikesh-beauty-site% --delete --exclude \"https://github.com/harikeshsingh0414/beauty.git/*\" --exclude \"Jenkinsfile\""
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
