---
lang: en-US
title: "Material and Cupertino Decoupling in Flutter: How to Migrate Without Breaking Your Dependencies"
description: "Article(s) > Material and Cupertino Decoupling in Flutter: How to Migrate Without Breaking Your Dependencies"
icon: fa-brands fa-dart-lang
category:
  - Dart
  - Flutter
  - Article(s)
tag:
  - blog
  - freecodecamp.org
  - dart
  - flutter
head:
  - - meta:
    - property: og:title
      content: "Article(s) > Material and Cupertino Decoupling in Flutter: How to Migrate Without Breaking Your Dependencies"
    - property: og:description
      content: "Material and Cupertino Decoupling in Flutter: How to Migrate Without Breaking Your Dependencies"
    - property: og:url
      content: https://chanhi2000.github.io/bookshelf/freecodecamp.org/material-and-cupertino-decoupling-in-flutter-migrate-without-breaking-dependencies.html
prev: /programming/dart/articles/README.md
date: 2026-12-09
isOriginal: false
author:
  - name: Gidudu Nicholas
    url: https://freecodecamp.org/news/author/nicowalter/
cover: https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/b6bb83ff-f6ac-4d27-a151-88e936fdc7e0.png
---

# {{ $frontmatter.title }} 관련

```component VPCard
{
  "title": "Dart > Article(s)",
  "desc": "Article(s)",
  "link": "/programming/dart/articles/README.md",
  "logo": "/images/ico-wind.svg",
  "background": "rgba(10,10,10,0.2)"
}
```

[[toc]]

---

<SiteInfo
  name="Material and Cupertino Decoupling in Flutter: How to Migrate Without Breaking Your Dependencies"
  desc="Every Flutter app I have written starts the same way. The first import in almost every file is import 'package:flutter/material.dart';, and I've never thought twice about it. Then the Flutter team ann"
  url="https://freecodecamp.org/news/material-and-cupertino-decoupling-in-flutter-migrate-without-breaking-dependencies"
  logo="https://cdn.freecodecamp.org/universal/favicons/favicon.ico"
  preview="https://cdn.hashnode.com/uploads/covers/5e1e335a7a1d3fcc59028c64/b6bb83ff-f6ac-4d27-a151-88e936fdc7e0.png"/>

Every Flutter app I have written starts the same way. The first import in almost every file is `import 'package:flutter/material.dart';`, and I've never thought twice about it.

Then the Flutter team announced that Material and Cupertino are leaving the framework and becoming standalone packages. I was preparing a talk on the change for DevFest Mbarara, so I did what I always do before I tell other developers something is easy: I tried it on a real project first, a betting app I designed two years ago. I ran `dart fix --apply --code=migrate_design_widgets`, and it added `material_ui` and `cupertino_ui` to the project for me. Then I ran `flutter pub get`, and it resolved without any errors.

A clean `pub get` only tells you the packages can coexist together. It doesn't tell you whether your code and your dependencies agree on the types they pass to each other. It took me a bit longer to understand why a migration that looks like a find-and-replace can break an app that depends on third-party packages.

This article is what I learned while preparing the talk and trying the migration. You'll learn what changed and why, how to migrate your own code, why packages you depend on can break the migration even when your code is perfect, and how to plan around that.

::: note Prerequisites

To follow along, you'll need:

- **Basic Dart and Flutter knowledge:** You should be comfortable reading Dart code and building a simple Flutter app with widgets, `StatelessWidget` and `MaterialApp`.
- **A recent Flutter SDK:** This article is based on Flutter 3.50 and Dart 3.14, where the in-framework Material and Cupertino libraries are formally deprecated. You can check your version by running `flutter --version`.
- **A Flutter project to try it on:** An existing app is ideal, especially one with a few third-party packages. A new sample app works too, but you won't see the dependency problems described later.
- **Familiarity with** <VPIcon icon="iconfont icon-yaml"/>`pubspec.yaml` **and pub.dev:** You should know how to add a package and run `flutter pub get`.
- **A terminal:** You'll run `dart fix` and a few `flutter pub` commands.

You don't need any prior experience with `material_ui` or `cupertino_ui`. This article explains what you need to know.

:::

---

## What Changed: The Timeline

The Material and Cupertino design libraries are now standalone packages: [<VPIcon icon="fa-brands fa-dart-lang"/>`material_ui`](https://pub.dev/packages/material_ui) and [<VPIcon icon="fa-brands fa-dart-lang"/>`cupertino_ui`](https://pub.dev/packages/cupertino_ui). The change happened in stages, and each stage is tied to a Flutter release:

- **Flutter 3.44:** Contributions to the in-SDK Material and Cupertino code were frozen.
- **Flutter 3.47:** Version 1.0 of both packages was published, and you could opt in.
- **Flutter 3.50:** The in-framework libraries are formally deprecated.

The initial 1.0.0 releases match the frozen framework code, so the widgets you know are the widgets you get. Future releases will use semantic versioning, and the packages are planned for weekly releases, independent of SDK upgrades.

One thing isn't on the timeline, though: the official documentation gives no release or date for removing the in-framework libraries. "Deprecated" and "removed" are different things. Your existing imports still work today, which gives you room to plan.

---

## Why the Flutter Team Did It

The obvious question is "why change something that works?" The Flutter blog post announcing the decoupling, by Craig Labenz, gives three reasons:

1. **Upgrade friction:** Security and other fixes required updating Material and Cupertino as well, which kept many teams on older releases. Upgrades could take weeks.
2. **Slow release pace:** Stable releases arrive every three months. A change that happened just after a cutoff could wait during "a 16 week delay" before reaching a stable release.
3. **Weak base widgets:** Foundational features were often built inside the design libraries because the `widgets` library had gaps.

Decoupling addresses all three of these issues. The design libraries release on their own schedule, and the team is strengthening the `widgets` library so that other design languages can be built on top of it. The standalone packages have also been open to contributions from all Flutter developers since August 13, 2026, and the team says it remains committed to maintaining them.

Once you know that, the change makes more sense. It's a familiar trade-off: pulling something out of the core costs you convenience now, but buys you speed later.

---

## Migrating Your Own Code: The Easy Part

For your own code, migration is mostly mechanical. Run the fix rule:

```sh
dart fix --apply --code=migrate_design_widgets
```

This command changes imports from `package:flutter/material.dart` and `package:flutter/cupertino.dart` to the standalone packages. The command may add the packages to your <VPIcon icon="iconfont icon-yaml"/>`pubspec.yaml` for you, as it did in my project. If it doesn't, add them yourself:

```sh
flutter pub add material_ui
flutter pub add cupertino_ui
```

Then run `dart fix` once more to apply other automated fixes, such as import sorting.

If you prefer to migrate by hand, do this:

```dart
// Before
import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';

// After
import 'package:cupertino_ui/cupertino_ui.dart';
import 'package:material_ui/material_ui.dart';
```

### Localization Changes

Localization delegates for the design components moved too. You no longer need `flutter_localizations` for them:

```dart
// Before
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

MaterialApp(
  localizationsDelegates: const <LocalizationsDelegate<dynamic>>[
    GlobalCupertinoLocalizations.delegate,
    GlobalMaterialLocalizations.delegate,
    GlobalWidgetsLocalizations.delegate,
  ],
);

// After
import 'package:material_ui/material_ui.dart';

MaterialApp(
  localizationsDelegates: GlobalMaterialLocalizations.delegates,
);
```

Setting `localizationsDelegates` to `GlobalMaterialLocalizations.delegates` also includes the Cupertino and Widgets delegates, which simplifies setup.

The documentation shows this standard setup. If your app uses custom `LocalizationsDelegate`s, or delegates generated by `gen-l10n`, check how your delegate list is composed after the change and confirm it still includes everything your app needs.

At this point, you're finished if your app has no third-party packages that touch Material or Cupertino types. But this isn't the case for most real apps.

---

## What Surprised Me: Same Name, Different Type

Here's what catches people off guard. In Dart, a class's identity includes the library that declares it. After the move, `ColorScheme` in `package:material_ui` and `ColorScheme` in `package:flutter/material.dart` are two separate classes. They have the same name and the same fields, but Dart treats them as unrelated types.

You can see this with plain Dart, no Flutter needed:

```dart
// legacy.dart
class ColorScheme {
  const ColorScheme(this.name);
  final String name;
}

// modern.dart
class ColorScheme {
  const ColorScheme(this.name);
  final String name;
}

// main.dart
import 'legacy.dart' as legacy;
import 'modern.dart' as modern;

void applyScheme(modern.ColorScheme scheme) => print(scheme.name);

void main() {
  const old = legacy.ColorScheme('seed');
  applyScheme(old); // Compile-time error: the types are not assignable
}
```

The analyzer rejects the call. The classes look the same, but they come from different libraries, so one can't stand in for the other.

Now picture this in a real app. Say you depend on a package called `fancy_charts` (a made-up name) that hasn't migrated yet. Its public API takes a design type from the old library:

```dart
// Inside fancy_charts (not migrated yet)
import 'package:flutter/material.dart';

class FancyChart extends StatelessWidget {
  const FancyChart({super.key, required this.colorScheme});

  final ColorScheme colorScheme;

  @override
  Widget build(BuildContext context) {
    // ...
  }
}
```

Your app has migrated and now reads its theme from the new package:

```dart
// Your app (migrated)
import 'package:material_ui/material_ui.dart';

// Error: ColorScheme from material_ui is not the ColorScheme
// that FancyChart expects
FancyChart(colorScheme: Theme.of(context).colorScheme);
```

Nothing is wrong with your code, and nothing is wrong with the package. The two simply disagree about which `ColorScheme` they're referencing. The Flutter documentation names the same problem with `FloatingActionButtonLocation`, `ColorScheme` and `TextTheme`: you can't pass one from `package:flutter/material.dart` where `package:material_ui` types are expected.

This is the bug that makes the migration feel extra tricky, because the error points at code you didn't change. That's why I think it's worth knowing about before you start, not after.

---

## What the Compatibility Bridge Fixes, and What It Doesn't

Flutter provides a temporary tool for apps with unmigrated dependencies: `MaterialUiCompatibilityBridge`. You wrap your app with it inside `MaterialApp.builder`:

```dart
import 'package:material_ui/material_ui.dart';

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF6750A4),
        ),
      ),
      builder: (BuildContext context, Widget? child) {
        return MaterialUiCompatibilityBridge(child: child!);
      },
      home: const HomeScreen(),
    );
  }
}
```

The bridge injects theme and localization data down the widget tree. Unmigrated widgets that read from context, such as `Theme.of(context)` or `MaterialLocalizations.of(context)`, keep working.

What it can't do is fix the type mismatch from the last section. If a dependency's public API uses in-framework types, the bridge can't convert them, because Dart's static typing treats them as distinct. The bridge keeps **runtime** behavior working, but it does nothing for **compile-time** types. Dependencies with this kind of API coupling must migrate before you can pass modern types to them.

I mention this because the name "compatibility bridge" can give the impression that it solves everything. It solves the runtime half of the problem, and that's all.

---

## How I Would Plan the Migration

If I were migrating an app with dependencies today, I would go in this order. Each step limits the damage of the next.

### Step 1: Take Inventory

List your direct dependencies and check which of them expose Material or Cupertino types in their public API, such as theme classes, color schemes, or button locations. A package that only uses `Theme.of(context)` internally is a lower risk than one that takes a `ColorScheme` parameter.

### Step 2: Update What Has Already Migrated

Run `flutter pub outdated` and check each package's changelog for a `material_ui` migration. Upgrade the ones that have moved.

### Step 3: Migrate Your Own Code

Run `dart fix --apply --code=migrate_design_widgets` and fix the localization delegates.

### Step 4: Add the Bridge If You Need It

If any dependency still reads theme or localization data from the old library, wrap your app with `MaterialUiCompatibilityBridge`.

The Flutter docs say that `material_ui` and `cupertino_ui` provide compatibility bridge utilities, but they only list and describe this one bridge, and everything they say it does (keeping `Theme.of(context)` and `MaterialLocalizations.of(context)` working) relates to Material. They don't document a separate Cupertino bridge, and they don't confirm that this one covers unmigrated Cupertino dependencies.

If you rely on a dependency that still imports `package:flutter/cupertino.dart`, test it after wrapping your app, and migrate it or isolate it behind an adapter if it still misbehaves.

### Step 5: Isolate Each Remaining Boundary

If a dependency's constructor or method still takes a legacy type such as `ColorScheme` or `FloatingActionButtonLocation`, you need an adapter at that boundary. Keep the old import in one adapter file, behind a prefix, and let the rest of your app pass plain values:

```dart title="lib/adapters/fancy_chart_adapter.dart"
import 'dart:ui' show Color;

import 'package:fancy_charts/fancy_charts.dart';
import 'package:flutter/material.dart' as legacy; // deprecated: keep it in this file only
import 'package:flutter/widgets.dart';

Widget buildChart({required Color seedColor}) {
  return FancyChart(
    colorScheme: legacy.ColorScheme.fromSeed(seedColor: seedColor),
  );
}
```

The rest of your app calls `buildChart(seedColor: ...)` and never touches the legacy `ColorScheme`. Notice that the adapter takes a plain `Color`. `Color` is a core type from `dart:ui`, not one of the design types that moved, so callers and the adapter share the same `Color`. The explicit `dart:ui` import makes the snippet self-contained and shows where `Color` comes from. The prefix on the legacy import is what keeps the two `ColorScheme` types apart.

This is one approach, not an official recipe, so test it in your own project. Its value is that when the dependency migrates, you change one file instead of hunting through the whole codebase.

### Step 6: Push the Fix Upstream

Open an issue or a pull request on each dependency that hasn't migrated. The same `dart fix` command that works for your app works for them. When a dependency ships its migration, upgrade it and delete the adapter.

---

## If You Maintain a Package

If you maintain a package, the Flutter documentation is clear: migrating to `material_ui` or `cupertino_ui` is a breaking change for consumers who haven't updated, so treat it as a major version bump.

The type problem above is the reason for this. The class and symbol names stay the same, but they come from a new library. If your public API exposes a design type, such as a `ColorScheme` parameter or a `TextTheme` return value, then changing the import changes the type your users have to pass. Their code stops compiling until they migrate, too. A minor or patch version would hide that break from semantic versioning.

If your package only uses design types internally, the change is less disruptive to your users, but it's still worth making explicit in the changelog.

---

## Final Thoughts

The import change is the easy part of this migration. `dart fix` handles it in minutes, and your own code is rarely where it goes wrong.

The point I would stress most, and the one I built my DevFest Mbarara talk around, is that in Dart a type belongs to the library that declares it. Moving a class changes what it is, even when its name and fields stay the same. That's why the work is most evident at the edges of your app, where your code comes into contact with a package that hasn't moved yet, and why a runtime tool like the compatibility bridge can't solve a compile-time problem.

Removal has no date yet, so you need to decide the timing. Before you change a single import, open your <VPIcon icon="iconfont icon-yaml"/>`pubspec.yaml` and check your dependencies. The best time to find out which of them will be an issue is before the migration, not halfway through it.

::: info References

<SiteInfo
  name="Migrate to standalone material_ui and cupertino_ui packages"
  desc="The Material and Cupertino design libraries are now available as standalone packages, decoupling design systems from the Flutter SDK."
  url="https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui"
  logo="https://docs.flutter.dev/assets/images/branding/flutter/icon/64.png"
  preview="https://docs.flutter.dev/assets/images/flutter-logo-sharing.png"/>
<!-- the official migration guide, with the `dart fix` command, the localization change, the compatibility bridge and its limits, and guidance for package authors. -->

<SiteInfo
  name="Material and Cupertino decoupling are here"
  desc="Why moving Material and Cupertino out of core Flutter accelerates fixes and development of new features"
  url="https://flutter.dev/blog/decoupling-material-cupertino"
  logo="https://flutter.dev/assets/favicon.26abda3864324ef4ac32dd0d3ce28907.png"
  preview="https://flutter.dev/assets/FlutterJenga_Still_OptA.952688f7f4c863bff18fb8a641fca070.webp"/>
<!-- why the team decoupled the libraries, what changed and when, and how to contribute. -->

<SiteInfo
  name="material_ui | Flutter package"
  desc="The official Flutter Material UI Library, implementing Google's Material Design design system."
  url="https://pub.dev/packages/material_ui/"
  logo="https://pub.dev/static/hash-69ru94bn/img/flutter-logo-32x32.png"
  preview="https://pub.dev/static/hash-69ru94bn/img/pub-dev-icon-cover-image.png"/>
<!-- the Material package page, where you can check versions and releases. -->

<SiteInfo
  name="cupertino_ui | Flutter package"
  desc="The official Flutter Cupertino Design Library, implementing the iOS design system."
  url="https://pub.dev/packages/cupertino_ui/"
  logo="https://pub.dev/static/hash-69ru94bn/img/flutter-logo-32x32.png"
  preview="https://pub.dev/static/hash-69ru94bn/img/pub-dev-icon-cover-image.png"/>
<!-- the Cupertino package page, where you can check versions and releases. -->

:::

For the full details straight from the source, read the official Flutter documentation: [<VPIcon icon="iconfont icon-flutter"/>Migrating to `material_ui` and `cupertino_ui`](https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui).

<!-- TODO: add ARTICLE CARD -->
```component VPCard
{
  "title": "Material and Cupertino Decoupling in Flutter: How to Migrate Without Breaking Your Dependencies",
  "desc": "Every Flutter app I have written starts the same way. The first import in almost every file is import 'package:flutter/material.dart';, and I've never thought twice about it. Then the Flutter team ann",
  "link": "https://chanhi2000.github.io/bookshelf/freecodecamp.org/material-and-cupertino-decoupling-in-flutter-migrate-without-breaking-dependencies.html",
  "logo": "https://cdn.freecodecamp.org/universal/favicons/favicon.ico",
  "background": "rgba(10,10,35,0.2)"
}
```
