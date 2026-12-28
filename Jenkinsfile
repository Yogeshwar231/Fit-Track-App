pipeline {
    agent any

    tools {
        jdk 'JAVA_HOME'
        maven 'Maven'
        nodejs 'NodeJs'
    }

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Yogeshwar231/Fit-Track-App.git'
            }
        }

        stage('Build EurekaFitness') {
            steps {
                dir('Backend/EurekaFitness') {
                    bat 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build config_Server') {
            steps {
                dir('Backend/config_Server') {
                    bat 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build api-gatewayfitness') {
            steps {
                dir('Backend/api-gatewayfitness') {
                    bat 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build fitness-userservice') {
            steps {
                dir('Backend/fitness-userservice') {
                    bat 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build activityService') {
            steps {
                dir('Backend/activityService') {
                    bat 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build aiservice') {
            steps {
                dir('Backend/aiservice') {
                    bat 'mvn clean package -DskipTests'
                }
            }
        }

        stage('Build Frontend (React)') {
            steps {
                dir('Frontend/fitness-frontend') {
                    bat 'npm install'
                    bat 'npm run build'
                }
            }
        }
    }
}
