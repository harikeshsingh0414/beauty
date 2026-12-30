pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git 'https://github.com/harikeshsingh0414/beauty' 
              //checkout scm
            }
        }
        stage('Build') {
            steps {
                sh 'echo "Building the application..."'
                // Replace with your build command, e.g., sh 'npm install' or sh 'mvn clean package'
            }
        }
        stage('Test') {
            steps {
                sh 'echo "Running tests..."'
                // Replace with your test command, e.g., sh 'npm test' or sh 'mvn test'
            }
        }
        stage('Deploy') {
            steps {
                sh 'echo "Deploying..."'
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
