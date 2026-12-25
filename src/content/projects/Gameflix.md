---
title: Gameflix
description: Gameflix backend Service using Spring Boot with Kotlin
demoURL: https://opgg-hackthon.github.io/gameflix/
repoURL: https://github.com/OPGG-HACKTHON/gameflix
date: Jul 30, 2023
---

Gameflix backend Service using Spring Boot with Kotlin

The live service is no longer running. The source code, container image, and API documents are still available.

## Description

![Gameflix library page showing twelve game covers in a grid](Gameflix-main.png)

![Gameflix detail page for The Witcher 3 with its release date, genre, platforms, and a button to add it to the library](Gameflix-detail.png)

### Key Features

- Login with Google using OpenID Connect
- Connect Steam games using Oauth2.0
- Connect Blizzard games using Oauth 2.0
- Search and add games for your flavor

### Documents

- [API Documents - Swagger UI](https://opgg-hackthon.github.io/gameflix/)
- [Frontend Application - Github](https://github.com/OPGG-HACKTHON/gameflix-frontend)
    - [Frontend Storybook](https://opgg-hackthon.github.io/gameflix-frontend/)

## Getting Started

### From source code

``` shell
$ git clone https://github.com/OPGG-HACKTHON/gameflix.git
```

```shell
$ cd gameflix
$ ./gradlew bootRun
```

```shell
$ curl --location --request GET 'http://localhost:8080/actuator/health'
```

### From docker

```shell
$ docker pull ghcr.io/opgg-hackthon/gameflix:main
```

```shell
$ docker run --rm -p 8080:8080 ghcr.io/opgg-hackthon/gameflix:main
```

```shell
$ curl --location --request GET 'http://localhost:8080/actuator/health'
```

## Overview

### Design Principles

- Always test every package, class in codes
    - This is validated by jacoco-gradle-plugin
- Try to avoid including additional dependencies as much as possible
- Try to maintain codes in domain package remain pure kotlin code
    - Except for necessary spring annotations like `@RestController` `@Repository` `@Transactional`

### Diagrams

- You can open full diagram file in [gameflix.drawio](https://github.com/OPGG-HACKTHON/gameflix/blob/main/doc/gameflix.drawio) using draw.io
- Select a diagram below to open it at full size

#### Domain - User

[![Class diagram of the user domain: UserStoreService uses UserGameService, both use User, and all three depend on types in the game domain](Gameflix-domain-user.png)](https://raw.githubusercontent.com/OPGG-HACKTHON/gameflix/main/doc/domain.user.png)

- User is Google OpenID Connected User

#### Domain - Game

[![Class diagram of the game domain: IGDBGameRepository implements GameRepository, and the Blizzard, Epic Games, and Steam services extend GameStoreService](Gameflix-domain-game.png)](https://raw.githubusercontent.com/OPGG-HACKTHON/gameflix/main/doc/domain.game.png)

### Infrastructure - IGDB

[![Class diagram of the IGDB integration: IGDBGameRepository implements GameRepository and calls IGDBClient, which IGDBWebClient implements](Gameflix-infra-igdb.png)](https://raw.githubusercontent.com/OPGG-HACKTHON/gameflix/main/doc/gameflix-infrastructure.igdb.png)

## What can be done more

- User rates games


## Referenced

- [Working with the Container registry - GitHub Docs](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry#authenticating-to-the-container-registry)
- [Spring Boot Actuator: Production-ready Features](https://docs.spring.io/spring-boot/docs/current/reference/html/actuator.html#actuator.endpoints.info.build-information)
- [Spring Boot “How-to” Guides | 16.1 Generate Build Information](https://docs.spring.io/spring-boot/docs/current/reference/html/howto.html#howto.build.generate-info)

- [Using Spring Security 5 to integrate with OAuth 2-secured services such as Facebook and GitHub](https://spring.io/blog/2018/03/06/using-spring-security-5-to-integrate-with-oauth-2-secured-services-such-as-facebook-and-github)
- [Spring Security 5 - OAuth2 Login | Baeldung](https://www.baeldung.com/spring-security-5-oauth2-login)
- [Spring Security and OpenID Connect | Baeldung](https://www.baeldung.com/spring-security-openid-connect)
- [WebClient and OAuth2 Support | Baeldung](https://www.baeldung.com/spring-webclient-oauth2#springsecurity-internals)
- [Google Sign-In for Websites: Authentication with backends - YouTube](https://www.youtube.com/watch?v=j_31hJtWjlw&t=32s)
- [Authenticate with a backend server | Google Sign-In for Websites](https://developers.google.com/identity/sign-in/web/backend-auth)
- [Blizzard OAuth APIs | Documentation](https://develop.battle.net/documentation/battle-net/oauth-apis)
- [steam-user - npm](https://www.npmjs.com/package/steam-user)
- [skhamis/steam-game-picker: Allows you to use OpenID to sign in to your steam account and randomly choose games from your steam library using only React hooks](https://github.com/skhamis/steam-game-picker)



