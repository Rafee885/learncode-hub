# Builds one SEO landing page per language (python/, c/, cpp/, javascript/, java/)
# and sitemap.xml, using the courses and basics in data.js.
# Run it again after you change data.js:  powershell -ExecutionPolicy Bypass -File build-pages.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$base = 'https://rafee885.github.io/learncode-hub/'
$utf8 = New-Object System.Text.UTF8Encoding $false

function Save-Text($path, $text) {
  $dir = Split-Path -Parent $path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }
  [IO.File]::WriteAllText($path, $text, $utf8)
}
function ConvertTo-Html5($s) { [System.Net.WebUtility]::HtmlEncode($s) }
function Unescape-Js($s) {
  [regex]::Replace($s, '\\(.)', { param($m) if ($m.Groups[1].Value -eq 'n') { "`n" } else { $m.Groups[1].Value } })
}

# ---------- Read data.js ----------
$js = [IO.File]::ReadAllText((Join-Path $root 'data.js'), $utf8)
$cut = $js.IndexOf('const BASICS')
$coursePart = $js.Substring(0, $cut)
$basicsPart = $js.Substring($cut)

$dq = '"((?:[^"\\]|\\.)*)"'
$sq = "'((?:[^'\\]|\\.)*)'"
$courseRx = "title: $dq, creator: $dq, lang: $dq, level: $dq, format: $dq,\s*desc: $dq, url: $dq"
$courses = foreach ($m in [regex]::Matches($coursePart, $courseRx)) {
  $g = $m.Groups
  [pscustomobject]@{
    title = Unescape-Js $g[1].Value; creator = Unescape-Js $g[2].Value; lang = Unescape-Js $g[3].Value
    level = Unescape-Js $g[4].Value; format = Unescape-Js $g[5].Value; desc = Unescape-Js $g[6].Value
    url = Unescape-Js $g[7].Value
  }
}

$basics = @{}
$heads = [regex]::Matches($basicsPart, '(?m)^  "?([A-Za-z+#]+)"?: \{')
for ($i = 0; $i -lt $heads.Count; $i++) {
  $start = $heads[$i].Index
  $end = if ($i + 1 -lt $heads.Count) { $heads[$i + 1].Index } else { $basicsPart.Length }
  $block = $basicsPart.Substring($start, $end - $start)
  $intro = Unescape-Js ([regex]::Match($block, "intro: $dq").Groups[1].Value)
  $lessons = foreach ($l in [regex]::Matches($block, "\{ title: $dq, text: $dq, code: $sq \}")) {
    [pscustomobject]@{ title = Unescape-Js $l.Groups[1].Value; text = Unescape-Js $l.Groups[2].Value; code = Unescape-Js $l.Groups[3].Value }
  }
  $basics[$heads[$i].Groups[1].Value] = [pscustomobject]@{ intro = $intro; lessons = @($lessons) }
}

# ---------- Page content for each language ----------
$guides = @(
  [ordered]@{
    slug = 'python'; name = 'Python'; also = @()
    title = 'Learn Python for Free: Basics and the Best Free Python Courses'
    desc = 'Start Python from zero: print, variables, loops and functions with examples, plus the best free Python courses from Harvard CS50, freeCodeCamp and more.'
    lead = 'Python is the most popular first programming language. Learn the four basics on this page, then pick a free course to keep going.'
    why = 'Python code is short and reads almost like English, so you can focus on solving problems instead of fighting the syntax. It is used for websites, data science, AI, automation and school projects, which makes it one of the most useful languages to know.'
    build = @('Scripts that rename files, fill spreadsheets or send emails for you', 'Websites and APIs with Django or Flask', 'Data analysis and charts with pandas and Matplotlib', 'AI and machine learning projects', 'Simple 2D games with Pygame')
    run = 'Install Python from <a href="https://www.python.org/downloads/">python.org</a>. On Windows, tick <strong>Add python.exe to PATH</strong> during setup. Save your code in a file such as <code>hello.py</code>, open a terminal in that folder and run <code>python hello.py</code>.'
    faq = @(
      @('Is Python good for complete beginners?', 'Yes. Python is the language most universities and online courses use for absolute beginners, because its syntax is simple and it gives clear error messages.'),
      @('How long does it take to learn the Python basics?', 'With about an hour a day, most people learn the basics (variables, loops, functions, lists) in two to four weeks. Building real projects comfortably usually takes a few months of practice.'),
      @('Which free Python course should I start with?', 'If you have never coded, start with Python for Everybody. If you want a more challenging course with weekly problem sets, take Harvard CS50P. Both are free.')
    )
  },
  [ordered]@{
    slug = 'c'; name = 'C'; also = @()
    title = 'Learn C Programming for Free: Basics and the Best Free C Courses'
    desc = 'Learn C from scratch: printf, variables, loops and functions with examples, plus the best free C courses, including Harvard CS50x and Beej''s Guide to C.'
    lead = 'C shows you how computers really work underneath. Learn the basics on this page, then pick a free C course.'
    why = 'C is the language underneath operating systems, embedded devices and many other programming languages. Learning it teaches you how memory, pointers and compilers work, and it is taught in most university computer science courses.'
    build = @('Programs for microcontrollers and embedded devices', 'Fast command-line tools', 'Data structures such as linked lists, stacks and trees', 'Your own small shell, file utilities or text games', 'A strong base for learning C++, Java and other languages')
    run = 'C needs a compiler. On Windows, install <a href="https://www.msys2.org/">MSYS2</a> and its GCC package, or use Visual Studio. On macOS run <code>xcode-select --install</code>, and on Linux install <code>gcc</code>. Then compile with <code>gcc hello.c -o hello</code> and run the program with <code>./hello</code>.'
    faq = @(
      @('Is C hard for beginners?', 'C is harder than Python because you manage types and memory yourself, but the basics are small. Many people learn C as their first language through Harvard CS50x.'),
      @('Should I learn C or Python first?', 'Python is easier to start with and gets you building things faster. C is the better choice if your university course uses it or you want to understand how computers work. Many learners do Python first, then C.'),
      @('What is the best free course to learn C?', 'Harvard CS50x is the most popular free introduction and teaches C in its first weeks. For practice in the browser, try Learn-C.org, and for depth on pointers read Beej''s Guide to C.')
    )
  },
  [ordered]@{
    slug = 'cpp'; name = 'C++'; also = @('C')
    title = 'Learn C++ for Free: Basics and the Best Free C++ Courses'
    desc = 'Learn C++ from scratch: output, variables and loops with examples, plus the best free C++ resources such as LearnCpp.com and Harvard CS50x.'
    lead = 'C++ powers games, browsers and high-speed software. Learn the basics here, then go deeper with free courses.'
    why = 'C++ gives you the speed of C plus classes, safer strings and a large standard library. It is used in game engines such as Unreal Engine, web browsers, trading systems and competitive programming.'
    build = @('Games and game engine tools', 'Fast desktop apps', 'Solutions for competitive programming contests', 'Robotics and embedded projects', 'Simulations and graphics programs')
    run = 'Install a compiler: MSYS2 with GCC or Visual Studio on Windows, <code>xcode-select --install</code> on macOS, or <code>g++</code> on Linux. Compile with <code>g++ hello.cpp -o hello</code> and run <code>./hello</code>.'
    faq = @(
      @('Should I learn C or C++ first?', 'You do not need C before C++. If your goal is games or competitive programming, start with C++. If your course teaches C first, the C basics carry over directly.'),
      @('Is C++ good for competitive programming?', 'Yes. C++ is the most used language in contests because it is fast and its standard library has ready-made data structures and algorithms.'),
      @('What is the best free way to learn C++?', 'LearnCpp.com is the most complete free C++ tutorial, from your first program to modern C++. Harvard CS50x is a good companion for general programming skills.')
    )
  },
  [ordered]@{
    slug = 'javascript'; name = 'JavaScript'; also = @('Web (HTML/CSS)')
    title = 'Learn JavaScript for Free: Basics and the Best Free JavaScript Courses'
    desc = 'Learn JavaScript from zero: console.log, variables, loops and functions with examples, plus the best free JavaScript courses from MDN, javascript.info and more.'
    lead = 'JavaScript is the language of the web. You can try it right now in your browser, then continue with a free course.'
    why = 'JavaScript is the only language that every web browser runs, so it is essential for building websites. With Node.js it also runs on servers, which means one language can cover a whole web app.'
    build = @('Interactive websites and web apps', 'Browser games', 'Backend servers and APIs with Node.js', 'Mobile apps with React Native', 'Browser extensions')
    run = 'You already have JavaScript: open any web page, press <strong>F12</strong> and choose the <strong>Console</strong> tab, then type code and press Enter. To run files on your computer, install <a href="https://nodejs.org/">Node.js</a> and run <code>node hello.js</code>.'
    faq = @(
      @('Are Java and JavaScript the same?', 'No. They are different languages with similar names. JavaScript runs in web browsers and on servers with Node.js, while Java is used for Android, large business systems and many university courses.'),
      @('Do I need to learn HTML and CSS before JavaScript?', 'It helps. HTML and CSS take a short time to learn, and JavaScript is most fun when you can change a real web page with it. The Odin Project teaches all three in order.'),
      @('What is the best free JavaScript course?', 'The Modern JavaScript Tutorial at javascript.info is a complete course with tasks after each chapter. The MDN JavaScript Guide is the reference professionals use every day.')
    )
  },
  [ordered]@{
    slug = 'java'; name = 'Java'; also = @()
    title = 'Learn Java for Free: Basics and the Best Free Java Courses'
    desc = 'Learn Java from scratch: printing, variables and loops with examples, plus the best free Java courses, including the University of Helsinki Java MOOC.'
    lead = 'Java runs Android apps and huge business systems. Learn the basics here, then follow a free Java course.'
    why = 'Java is one of the most used languages in companies and universities. It is strongly typed, runs on any operating system and has a huge set of libraries and jobs, especially for backend and Android development.'
    build = @('Backend services and web APIs with Spring', 'Android apps', 'Desktop apps', 'Minecraft mods', 'University and school projects')
    run = 'Install a Java Development Kit (JDK), for example <a href="https://adoptium.net/">Eclipse Temurin</a>. Save your code in <code>Main.java</code> and run it with <code>java Main.java</code>. Java 11 and later can run a single file like this without a separate compile step.'
    faq = @(
      @('Is Java good for beginners?', 'Yes. Java is a little longer to write than Python, but its strict rules help you learn good habits, and it is taught in many schools and universities.'),
      @('Is Java still used for Android?', 'Yes. Kotlin is now Google''s preferred language for Android, but Java is still fully supported and many apps and tutorials use it. The two languages work together.'),
      @('What is the best free Java course?', 'The University of Helsinki Java Programming MOOC is highly rated and has hundreds of exercises. The official dev.java learning path is a good reference alongside it.')
    )
  }
)

# ---------- HTML builders ----------
function Course-Card($c) {
@"
        <article class="card">
          <div class="tags"><span class="tag">$(ConvertTo-Html5 $c.lang)</span><span class="tag">$(ConvertTo-Html5 $c.level)</span><span class="tag">$(ConvertTo-Html5 $c.format)</span></div>
          <h3>$(ConvertTo-Html5 $c.title)</h3>
          <p class="by">by $(ConvertTo-Html5 $c.creator)</p>
          <p class="desc">$(ConvertTo-Html5 $c.desc)</p>
          <a class="go" href="$(ConvertTo-Html5 $c.url)" target="_blank" rel="noopener">Open course &rarr;</a>
        </article>
"@
}

foreach ($g in $guides) {
  $url = $base + $g.slug + '/'
  $b = $basics[$g.name]
  $lessons = ($b.lessons | ForEach-Object {
    "        <div class=`"lesson`"><h3>$(ConvertTo-Html5 $_.title)</h3><p>$(ConvertTo-Html5 $_.text)</p><pre><code>$(ConvertTo-Html5 $_.code)</code></pre></div>"
  }) -join "`n"
  $main = @($courses | Where-Object { $_.lang -eq $g.name })
  $mainCards = ($main | ForEach-Object { Course-Card $_ }) -join "`n"
  $alsoHtml = ''
  foreach ($a in $g.also) {
    $extra = @($courses | Where-Object { $_.lang -eq $a })
    if ($extra.Count) {
      $alsoHtml += "`n      <h3 class=`"group`">Also helpful: $(ConvertTo-Html5 $a) courses</h3>`n      <div class=`"grid`">`n" + (($extra | ForEach-Object { Course-Card $_ }) -join "`n") + "`n      </div>"
    }
  }
  $build = ($g.build | ForEach-Object { "        <li>$(ConvertTo-Html5 $_)</li>" }) -join "`n"
  $faqHtml = ($g.faq | ForEach-Object { "      <details><summary>$(ConvertTo-Html5 $_[0])</summary><p>$(ConvertTo-Html5 $_[1])</p></details>" }) -join "`n"
  $others = ($guides | Where-Object { $_.slug -ne $g.slug } | ForEach-Object { "        <a class=`"btn`" href=`"../$($_.slug)/`">Learn $(ConvertTo-Html5 $_.name)</a>" }) -join "`n"

  $faqLd = [ordered]@{ '@context' = 'https://schema.org'; '@type' = 'FAQPage'; mainEntity = @(
    $g.faq | ForEach-Object { [ordered]@{ '@type' = 'Question'; name = $_[0]; acceptedAnswer = [ordered]@{ '@type' = 'Answer'; text = $_[1] } } }
  ) } | ConvertTo-Json -Depth 6 -Compress
  $crumbLd = [ordered]@{ '@context' = 'https://schema.org'; '@type' = 'BreadcrumbList'; itemListElement = @(
    [ordered]@{ '@type' = 'ListItem'; position = 1; name = 'LearnCode Hub'; item = $base },
    [ordered]@{ '@type' = 'ListItem'; position = 2; name = "Learn $($g.name)"; item = $url }
  ) } | ConvertTo-Json -Depth 6 -Compress

  $html = @"
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>$(ConvertTo-Html5 $g.title)</title>
  <meta name="description" content="$(ConvertTo-Html5 $g.desc)">
  <link rel="canonical" href="$url">
  <meta name="theme-color" content="#5b4cf0">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="LearnCode Hub">
  <meta property="og:title" content="$(ConvertTo-Html5 $g.title)">
  <meta property="og:description" content="$(ConvertTo-Html5 $g.desc)">
  <meta property="og:url" content="$url">
  <meta property="og:image" content="$($base)og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:alt" content="LearnCode Hub: free coding basics, browser challenges and the best free courses">
  <meta property="og:locale" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="$($base)og-image.png">
  <meta name="twitter:image:alt" content="LearnCode Hub: free coding basics, browser challenges and the best free courses">
  <script type="application/ld+json">$crumbLd</script>
  <script type="application/ld+json">$faqLd</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Space+Grotesk:wght@500;700&display=swap">
  <link rel="stylesheet" href="../styles.css">
  <link rel="manifest" href="../manifest.webmanifest">
  <link rel="apple-touch-icon" href="../icon-192.png">
  <script src="../site.js"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap nav">
      <a href="../" class="logo"><span class="logo-mark">&lt;/&gt;</span> LearnCode Hub</a>
      <nav aria-label="Main">
        <a href="#basics">Basics</a>
        <a href="#courses">Courses</a>
        <a href="../challenges/">Challenges</a>
        <a href="../quiz/">Quiz</a>
        <a href="../projects/">Projects</a>
        <a href="../#about">About</a>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="wrap">
        <p class="crumbs"><a href="../">LearnCode Hub</a> / Learn $(ConvertTo-Html5 $g.name)</p>
        <h1>Learn $(ConvertTo-Html5 $g.name) for free</h1>
        <p>$(ConvertTo-Html5 $g.lead)</p>
        <div class="hero-actions">
          <a class="btn primary" href="#basics">Start with the basics</a>
          <a class="btn" href="#courses">Best free $(ConvertTo-Html5 $g.name) courses</a>
        </div>
      </div>
    </section>

    <section class="wrap section prose">
      <h2>Why learn $(ConvertTo-Html5 $g.name)?</h2>
      <p>$(ConvertTo-Html5 $g.why)</p>
      <h3>What you can build</h3>
      <ul>
$build
      </ul>
      <h3>How to run $(ConvertTo-Html5 $g.name) code</h3>
      <p>$($g.run)</p>
    </section>

    <section id="basics" class="wrap section">
      <h2>$(ConvertTo-Html5 $g.name) basics</h2>
      <p class="sub">$(ConvertTo-Html5 $b.intro)</p>
      <div class="basics-panel">
$lessons
      </div>
    </section>

    <section id="courses" class="wrap section">
      <h2>Best free $(ConvertTo-Html5 $g.name) courses</h2>
      <p class="sub">Free (or free to audit) courses from trusted creators, picked for beginners.</p>
      <div class="grid">
$mainCards
      </div>$alsoHtml
    </section>

    <section id="faq" class="wrap section faq">
      <h2>$(ConvertTo-Html5 $g.name) questions</h2>
$faqHtml
    </section>

    <section class="wrap section">
      <h2>Learn another language</h2>
      <div class="guide-links">
$others
        <a class="btn" href="../#courses">All courses</a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <a href="../" class="logo"><span class="logo-mark">&lt;/&gt;</span> LearnCode Hub</a>
          <p>Free coding basics, practice and the best free courses. All courses belong to their creators; LearnCode Hub only links to them.</p>
        </div>
        <div>
          <h4>Learn</h4>
          <a href="../python/">Python</a>
          <a href="../javascript/">JavaScript</a>
          <a href="../c/">C</a>
          <a href="../cpp/">C++</a>
          <a href="../java/">Java</a>
        </div>
        <div>
          <h4>Tools</h4>
          <a href="../challenges/">Challenges</a>
          <a href="../quiz/">Language quiz</a>
          <a href="../projects/">Project ideas</a>
          <a href="https://wa.me/?text=Learning%20to%20code%3F%20This%20free%20site%20has%20beginner%20basics%2C%20a%20'which%20language%20first%3F'%20quiz%20and%20coding%20challenges%20that%20run%20in%20your%20browser%3A%20https%3A%2F%2Frafee885.github.io%2Flearncode-hub%2F" rel="noopener" target="_blank">Share on WhatsApp</a>
          <a href="https://github.com/Rafee885/learncode-hub/issues/new?title=Course+suggestion">Suggest a course</a>
        </div>
      </div>
      <p>&copy; 2026 Rayhan Zaman Rafee &middot; Made in Bangladesh</p>
    </div>
  </footer>
  <script data-goatcounter="https://learncode-hub.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
"@
  Save-Text (Join-Path $root "$($g.slug)\index.html") $html
  Write-Output ("{0,-12} {1} lessons, {2} courses" -f $g.slug, $b.lessons.Count, $main.Count)
}

# ---------- sitemap.xml ----------
$today = Get-Date -Format 'yyyy-MM-dd'
$urls = @($base) + ($guides | ForEach-Object { $base + $_.slug + '/' }) + @(($base + 'challenges/'), ($base + 'quiz/'), ($base + 'projects/'), ($base + 'bn/'), ($base + 'bn/quiz/'))
$sitemap = "<?xml version=`"1.0`" encoding=`"UTF-8`"?>`n<urlset xmlns=`"http://www.sitemaps.org/schemas/sitemap/0.9`">`n" +
  (($urls | ForEach-Object { "  <url>`n    <loc>$_</loc>`n    <lastmod>$today</lastmod>`n  </url>" }) -join "`n") + "`n</urlset>`n"
Save-Text (Join-Path $root 'sitemap.xml') $sitemap
Write-Output "sitemap.xml  $($urls.Count) URLs"
