pipeline {
  agent any
  environment {
    DOCKERHUB_USER = 'atharvauparekj'
    DOCKERHUB_CRED_ID = 'dockerhub-creds'
  }
  options { timestamps() }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Install & Test') {
      steps {
        dir('user-service')    { sh 'npm ci && npm test' }
        dir('order-service')   { sh 'npm ci && npm test' }
        dir('payment-service') { sh 'npm ci && npm test' }
      }
    }
    stage('Build Images') {
      steps {
        script {
          COMMIT = sh(script: "git rev-parse --short HEAD", returnStdout: true).trim()
          SERVICE_IMAGES = [
            [name: 'user-service',    port: '3001'],
            [name: 'order-service',   port: '3002'],
            [name: 'payment-service', port: '3003']
          ]
          SERVICE_IMAGES.each { svc ->
            sh """
              docker build -t ${DOCKERHUB_USER}/${svc.name}:${COMMIT} ./${svc.name}
            """
          }
        }
      }
    }
    stage('Login & Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: "${DOCKERHUB_CRED_ID}", usernameVariable: 'USER', passwordVariable: 'PASS')]) {
          sh 'echo "$PASS" | docker login -u "$USER" --password-stdin'
        }
        script {
          SERVICE_IMAGES.each { svc ->
            sh "docker push ${DOCKERHUB_USER}/${svc.name}:${COMMIT}"
          }
        }
      }
    }
  }
  post {
    always {
      sh 'docker logout || true'
      cleanWs()
    }
  }
}
