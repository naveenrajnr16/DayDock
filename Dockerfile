# Stage 1: Build JAR with Maven & JDK 17
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app

# Configure Google Asia-Pacific Maven Central mirror to avoid 429 rate limits on Render
RUN mkdir -p /root/.m2 && printf '%s\n' \
  '<settings>' \
  '  <mirrors>' \
  '    <mirror>' \
  '      <id>google-maven-central</id>' \
  '      <name>GCS Maven Central mirror Asia Pacific</name>' \
  '      <url>https://maven-central-asia.storage-download.googleapis.com/maven2/</url>' \
  '      <mirrorOf>central</mirrorOf>' \
  '    </mirror>' \
  '  </mirrors>' \
  '</settings>' > /root/.m2/settings.xml

# Copy Maven descriptor first for better layer caching
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy backend source and build
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Minimal runtime image with JRE 17
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
