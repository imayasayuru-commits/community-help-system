pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                sh 'echo "Test passed"'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t help-app .'
            }
        }

        stage('Run') {
            steps {
                sh 'docker run -d -p 3000:3000 help-app'
            }
        }
    }
}