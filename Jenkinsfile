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
                echo 'Deploying...'
                // Replace with your deployment steps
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
