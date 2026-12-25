---
title: realworld-springboot-java
description: Spring boot java implementation of realworld example.app
date: Apr 9 2021
repoURL: https://github.com/raeperd/realworld-springboot-java
---
[RealWorld](https://github.com/gothinkster/realworld) backend in Java, built with Spring Boot, `spring-security`, and `spring-data-jpa`.

## Design principles
- Classes are `final` and package private whenever possible.
- Every package, class, and method is tested, except some boilerplate such as `equals` and `hashCode`. JaCoCo verifies the coverage.
- Additional dependencies are avoided. JWT generation and validation are [implemented without a third-party library](https://github.com/raeperd/realworld-springboot-java/issues/3).
- Domain classes stay POJOs, except for Spring annotations like `@Service`, `@Repository`, and `@Transactional`. Lombok is not allowed in the domain package.

## Getting started
```sh
$ ./gradlew build bootRun
```

Or run the container image:
```sh
$ docker run --rm -p 8080:8080 ghcr.io/raeperd/realworld-spring-boot-java:main
```

With the application running, `./doc/run-api-tests.sh` tests the API.
