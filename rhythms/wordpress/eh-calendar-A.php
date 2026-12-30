/**
 * Epiphany House rhythm: master list, public calendar feed and JSON for the page, homepage and app.
 *
 * THE MASTER LIST NOW LIVES ON GITHUB: steveyjones/eh-pages, file rhythms/data.json
 * (served at https://steveyjones.github.io/eh-pages/rhythms/data.json). Edit it there;
 * this snippet picks it up within about 15 minutes and clears the site cache itself.
 * The phone app's files (rhythms/app/) are copied from GitHub to /app/ the same way.
 * The lists below are only a fallback for when GitHub can't be reached.
 *
 * Add with WPCode as a PHP snippet ("Run everywhere").
 *
 *   Page data:      /wp-json/eh/v1/rhythm.json
 *   Calendar feed:  /wp-json/eh/v1/rhythm.ics
 *   Filtered feed:  /wp-json/eh/v1/rhythm.ics?cats=P,H   (P pray, L learn, H welcome, S serve, X special days)
 *
 * If the Outlook snippet (epiphany-calendar-feed.php) is installed, its one-off
 * events are added to Special days automatically.
 *
 * Days: 0 Mon, 1 Tue, 2 Wed, 3 Thu, 4 Fri, 5 Sat, 6 Sun.  Times are 24-hour, UK time.
 * dur = minutes (used for calendar end times and "Happening now").
 */

/** The master list from GitHub (cached 5 minutes; last good copy kept if GitHub is unreachable). */
function eh_rhythm_source() {
    static $memo = null;
    if ($memo !== null) return $memo ?: null;
    $src = get_transient('eh_rhythm_src');
    if ($src === false) {
        $src = null;
        $r = wp_remote_get('https://steveyjones.github.io/eh-pages/rhythms/data.json', ['timeout' => 6]);
        if (!is_wp_error($r) && wp_remote_retrieve_response_code($r) === 200) {
            $j = json_decode(wp_remote_retrieve_body($r), true);
            if (is_array($j) && isset($j['weekly'], $j['monthly']) && is_array($j['weekly']) && is_array($j['monthly'])) $src = $j;
        }
        if ($src) {
            $hash = md5(wp_json_encode($src));
            if (get_option('eh_rhythm_src_hash') !== $hash) {
                update_option('eh_rhythm_src_last', $src, false);
                update_option('eh_rhythm_src_hash', $hash, false);
                if (function_exists('sg_cachepress_purge_cache')) sg_cachepress_purge_cache(); // list changed: refresh cached pages and feeds
            }
        } else {
            $src = get_option('eh_rhythm_src_last') ?: null;
        }
        set_transient('eh_rhythm_src', $src ?: [], 5 * MINUTE_IN_SECONDS);
    }
    $memo = $src ?: [];
    return $src ?: null;
}

function eh_rhythm_data() {
    $aw   = 'anotherway@trurocathedral.org.uk';
    $cote = 'cote@epiphanyhouse.co.uk';
    $data = [
        'weekly' => [
            ['name' => 'Morning Prayer', 'cat' => 'P', 'days' => [0,1,2,3], 't' => '08:30', 'dur' => 30, 'where' => 'Chapel', 'meta' => 'Monday to Thursday · hosted by Another Way & the EH team', 'expect' => 'Thirty minutes of simple shared prayer, readings and silence.'],
            ['name' => 'Gardening', 'cat' => 'S', 'days' => [1], 't' => '09:00', 'dur' => 180, 'where' => 'Epiphany House', 'meta' => 'Tuesdays · arrive any time', 'expect' => 'Outdoor jobs for all abilities. Many of us stay on for the Eucharist and shared lunch.'],
            ['name' => 'Wednesday Prayer', 'org' => 'CotE', 'cat' => 'P', 'days' => [2], 't' => '10:00', 'dur' => 60, 'where' => 'Chapel', 'meta' => 'Wednesdays', 'expect' => 'Prayer together in the chapel. Everyone is welcome to join.'],
            ['name' => 'Sunday Gathering', 'org' => 'Another Way', 'cat' => 'P', 'days' => [6], 't' => '10:30', 'dur' => 90, 'where' => 'Godrevy Room', 'meta' => "Sundays · contact $aw", 'expect' => 'An informal community gathering. Come as you are.'],
            ['name' => 'Eucharist', 'cat' => 'P', 'days' => [1], 't' => '12:00', 'dur' => 40, 'where' => 'Chapel', 'meta' => 'Tuesdays', 'expect' => 'A short, simple communion service in the chapel.'],
            ['name' => 'Shared Lunch', 'cat' => 'H', 'days' => [1], 't' => '12:40', 'dur' => 60, 'where' => 'Epiphany House', 'meta' => 'Every Tuesday', 'expect' => 'Bring your own picnic and eat together after the Eucharist.'],
            ['name' => 'Examen', 'cat' => 'P', 'days' => [3], 'skip' => ['2026-12-10'], 't' => '16:30', 'dur' => 45, 'where' => 'Chapel', 'meta' => 'followed by end-of-day beverages · also on Zoom', 'expect' => 'A short guided look back over the day, then a drink and a chat.'],
            ['name' => 'Compline', 'org' => 'CotE', 'cat' => 'P', 'days' => [3], 't' => '20:30', 'dur' => 30, 'where' => 'Online on Zoom', 'meta' => "For the Zoom link, contact $cote", 'expect' => 'Quiet night prayer to close the day, from wherever you are.'],
        ],
        // rule: wd = weekday (0 Mon), n = which one in the month (e.g. 1st Friday).
        //   wk => 1 means 'that weekday in week n', where week 1 starts on the month's first Monday
        //   (so Tuesday of week 2 is the day after the 2nd Monday). week = shaded quarter on the page.
        'monthly' => [
            ['name' => 'Worship & Intercession', 'cat' => 'P', 'rule' => ['wd' => 4, 'n' => 1], 'week' => 1, 'pat' => '1st Friday', 't' => '22:00', 'dur' => 240, 'where' => 'Chapel', 'meta' => 'Chapel · 10pm–2am, ending with Compline', 'expect' => 'Worship and prayer for Cornwall and the world.'],
            ['name' => 'Formation Group', 'org' => 'Another Way', 'cat' => 'L', 'rule' => ['wd' => 1, 'n' => 2, 'wk' => 1], 'week' => 2, 'pat' => 'Tuesday · 2nd week', 'dur' => 90, 'where' => 'Epiphany House', 'meta' => "Contact $aw", 'expect' => 'Exploring faith and discipleship together.'],
            ['name' => 'Social Action Group', 'org' => 'Another Way', 'cat' => 'S', 'rule' => ['wd' => 1, 'n' => 3, 'wk' => 1], 'week' => 3, 'pat' => 'Tuesday · 3rd week', 't' => '19:30', 'dur' => 90, 'where' => 'Epiphany House', 'meta' => "7.30pm · $aw", 'expect' => 'Planning and doing practical good in our community.'],
            ['name' => 'Community Meal', 'org' => 'Another Way', 'cat' => 'H', 'rule' => ['wd' => 1, 'n' => 4, 'wk' => 1], 'week' => 4, 'pat' => 'Tuesday · 4th week', 'dur' => 120, 'where' => 'Epiphany House', 'meta' => "Contact $aw", 'expect' => ''],
            ['name' => 'Quiet Day', 'org' => 'CotE', 'cat' => 'P', 'dates' => ['2026-11-14','2026-12-12','2027-01-16','2027-02-13','2027-03-13','2027-04-10','2027-05-15','2027-06-12','2027-07-10','2027-09-11','2027-10-16','2027-11-13','2027-12-11'], 'week' => 2, 'pat' => 'Saturday · usually 2nd week', 't' => '10:00', 'dur' => 360, 'where' => 'Epiphany House', 'meta' => '10am–4pm · no August date · judith.wheatley1@gmail.com', 'expect' => 'Spiritual practices, silence and time alone with God. Bring a packed lunch; tea and coffee provided.'],
        ],
        // Special days come only from the Outlook calendar (snippet C).
        'special' => [],
    ];

    // The live master list from GitHub replaces the fallback lists above.
    $src = eh_rhythm_source();
    if ($src) {
        $data['weekly']  = $src['weekly'];
        $data['monthly'] = $src['monthly'];
        if (!empty($src['special']) && is_array($src['special'])) $data['special'] = $src['special'];
    }

    // One-off events from Outlook, if that snippet is installed.
    if (function_exists('eh_calendar_feed')) {
        $resp = eh_calendar_feed();
        $more = is_object($resp) && method_exists($resp, 'get_data') ? $resp->get_data() : (array) $resp;
        $tz = new DateTimeZone('Europe/London');
        foreach ($more as $e) {
            $s = new DateTime($e['start']); $s->setTimezone($tz);
            $en = new DateTime($e['end']); $en->setTimezone($tz);
            $dup = false;
            foreach ($data['special'] as $x) if ($x['name'] === $e['title'] && $x['date'] === $s->format('Y-m-d')) $dup = true;
            if ($dup) continue;
            $t = $e['title'];
            $data['special'][] = ['name' => $t, 'date' => $s->format('Y-m-d'), 't' => $e['allDay'] ? null : $s->format('H:i'),
                'dur' => max(30, (int) (($en->getTimestamp() - $s->getTimestamp()) / 60)),
                'cat' => preg_match('/lunch|meal|supper|tea|breakfast|welcome|open house/i', $t) ? 'H' : (preg_match('/study|course|formation|lecture|learn|talk/i', $t) ? 'L' : (preg_match('/garden|volunteer|social action|work ?day|creation/i', $t) ? 'S' : 'P')),
                'where' => $e['location'] ?: 'Epiphany House', 'meta' => $e['location'] ?: 'Epiphany House', 'expect' => $e['description']];
        }
    }
    // Bank holidays: regular gatherings are postponed on these days.
    $y = (int) date('Y');
    $data['bankHolidays'] = eh_bank_holidays($y - 1) + eh_bank_holidays($y) + eh_bank_holidays($y + 1) + eh_bank_holidays($y + 2);
    $data['closed'] = eh_rhythm_closures();
    $data['bankHolidays'] = $data['bankHolidays'] + $data['closed'];
    return $data;
}

/**
 * Closures: date ranges with no regular gatherings (shown as "not meeting").
 * Add a line per break: [first day, last day, name].
 * To cancel a single gathering on one date, add 'skip' => ['YYYY-MM-DD'] to that gathering instead.
 */
function eh_rhythm_closures() {
    $ranges = [
        ['2026-12-21', '2027-01-02', 'Christmas break'],
    ];
    $src = eh_rhythm_source();
    if ($src && isset($src['closures']) && is_array($src['closures'])) {
        $ranges = [];
        foreach ($src['closures'] as $c) if (!empty($c['from']) && !empty($c['to'])) $ranges[] = [$c['from'], $c['to'], $c['name'] ?? 'Closed'];
    }
    $out = [];
    foreach ($ranges as $r) {
        $d = new DateTime($r[0]); $end = new DateTime($r[1]);
        while ($d <= $end) { $out[$d->format('Y-m-d')] = $r[2]; $d->modify('+1 day'); }
    }
    return $out;
}

add_action('rest_api_init', function () {
    register_rest_route('eh/v1', '/rhythm.json', [
        'methods' => 'GET', 'permission_callback' => '__return_true',
        'callback' => function () { return rest_ensure_response(eh_rhythm_data()); },
    ]);
    register_rest_route('eh/v1', '/rhythm.ics', [
        'methods' => 'GET', 'permission_callback' => '__return_true',
        'callback' => function ($req) {
            $cats = strtoupper((string) $req->get_param('cats'));
            header('Content-Type: text/calendar; charset=utf-8');
            header('Content-Disposition: inline; filename="epiphany-house.ics"');
            header('Cache-Control: public, max-age=3600');
            echo eh_rhythm_build_ics($cats);
            exit;
        },
    ]);
});

/** $cats: comma list of P,H,S,X. Empty = everything. */
function eh_rhythm_build_ics($cats = '') {
    $want  = $cats === '' ? ['P','L','H','S','X'] : array_filter(array_map('trim', explode(',', $cats)));
    $names = ['P' => 'Pray', 'L' => 'Learn', 'H' => 'Welcome', 'S' => 'Serve', 'X' => 'Special days'];
    $label = count($want) >= 5 ? 'Epiphany House' : 'Epiphany House · ' . implode(' · ', array_map(fn($c) => $names[$c] ?? $c, $want));
    $tz    = new DateTimeZone('Europe/London');
    $stamp = gmdate('Ymd\THis\Z');
    $from  = new DateTime('2026-11-01', $tz); // series start
    $note  = 'Times can change, especially during holiday periods. Please check with the organiser before you come.';
    $BY    = ['MO','TU','WE','TH','FR','SA','SU'];
    $d     = eh_rhythm_data();

    $L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Epiphany House//Rhythm//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
        'X-WR-CALNAME:' . eh_ics_escape($label), 'X-WR-CALDESC:Prayer\, food and service at Epiphany House\, Truro',
        'X-WR-TIMEZONE:Europe/London', 'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H',
        'BEGIN:VTIMEZONE', 'TZID:Europe/London',
        'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0000', 'TZOFFSETTO:+0100', 'TZNAME:BST', 'DTSTART:19700329T010000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
        'BEGIN:STANDARD', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0000', 'TZNAME:GMT', 'DTSTART:19701025T020000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
        'END:VTIMEZONE'];

    // Dates a recurring gathering would fall on a bank holiday, so calendars leave them out (EXDATE).
    $bh = [];
    for ($y = (int) $from->format('Y') - 1; $y <= (int) $from->format('Y') + 3; $y++) $bh += eh_bank_holidays($y);
$bh += eh_rhythm_closures();
    $skip = function ($e) use ($bh, $tz) {
        $out = [];
        foreach (array_keys($bh) as $ymd) {
            $d = new DateTime($ymd, $tz); $wd = (int) $d->format('N') - 1;
            if (!empty($e['days'])) { if (in_array($wd, $e['days'], true)) $out[] = $ymd; continue; }
            if (empty($e['rule'])) continue;
            $r = $e['rule'];
            if (!empty($r['wk'])) $hit = eh_rhythm_wk_date((int) $d->format('Y'), (int) $d->format('n'), $r['wd'], $r['n'], $tz);
            else { $hit = new DateTime('first ' . ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'][$r['wd']] . ' of ' . $d->format('F Y'), $tz); $hit->modify('+' . (7 * ($r['n'] - 1)) . ' days'); }
            if ($hit->format('Y-m-d') === $ymd) $out[] = $ymd;
        }
        if (!empty($e['skip'])) foreach ($e['skip'] as $x) $out[] = $x;
        $out = array_values(array_unique($out));
        sort($out);
        return $out;
    };

    $add = function ($e, $start, $rule, $uid) use (&$L, $tz, $stamp, $note, $skip) {
        $title = $e['name'] . (!empty($e['org']) ? ' — hosted by ' . $e['org'] : '');
        $L[] = 'BEGIN:VEVENT';
        $L[] = 'UID:' . $uid . '@epiphanyhouse.co.uk';
        $L[] = 'DTSTAMP:' . $stamp;
        if (empty($e['t'])) {
            $L[] = 'DTSTART;VALUE=DATE:' . $start->format('Ymd');
            $L[] = 'DTEND;VALUE=DATE:' . (clone $start)->modify('+1 day')->format('Ymd');
        } else {
            [$h, $m] = array_map('intval', explode(':', $e['t']));
            $s = (clone $start)->setTime($h, $m);
            $L[] = 'DTSTART;TZID=Europe/London:' . $s->format('Ymd\THis');
            $L[] = 'DTEND;TZID=Europe/London:' . (clone $s)->modify('+' . (int) $e['dur'] . ' minutes')->format('Ymd\THis');
        }
        if ($rule) {
            $L[] = 'RRULE:' . $rule;
            foreach ($skip($e) as $ymd) {
                if (empty($e['t'])) $L[] = 'EXDATE;VALUE=DATE:' . str_replace('-', '', $ymd);
                else $L[] = 'EXDATE;TZID=Europe/London:' . str_replace('-', '', $ymd) . 'T' . str_replace(':', '', $e['t']) . '00';
            }
            // Extra one-off dates ('add' in data.json), e.g. a gathering moved to a different week.
            foreach ((array) ($e['add'] ?? []) as $ymd) {
                if (empty($e['t'])) $L[] = 'RDATE;VALUE=DATE:' . str_replace('-', '', $ymd);
                else $L[] = 'RDATE;TZID=Europe/London:' . str_replace('-', '', $ymd) . 'T' . str_replace(':', '', $e['t']) . '00';
            }
        }
        $where = !empty($e['away']) ? $e['where'] : ($e['where'] === 'Online on Zoom' ? 'Online (Zoom)' : (($e['where'] && $e['where'] !== 'Epiphany House') ? $e['where'] . ', ' : '') . 'Epiphany House, Truro');
        $L[] = 'SUMMARY:' . eh_ics_escape($title);
        $L[] = 'LOCATION:' . eh_ics_escape($where);
        $L[] = 'DESCRIPTION:' . eh_ics_escape(trim(($e['expect'] ?? '') . "\n" . ($e['meta'] ?? '') . "\n\n" . $note));
        $L[] = 'URL:https://epiphanyhouse.co.uk';
        $L[] = 'END:VEVENT';
    };
    $slug = fn($s) => strtolower(trim(preg_replace('/[^A-Za-z0-9]+/', '-', $s), '-'));

    foreach ($d['weekly'] as $e) {
        if (!in_array($e['cat'], $want, true)) continue;
        $first = clone $from;
        while (!in_array(((int) $first->format('N')) - 1, $e['days'], true)) $first->modify('+1 day');
        $add($e, $first, 'FREQ=WEEKLY;BYDAY=' . implode(',', array_map(fn($x) => $BY[$x], $e['days'])), 'weekly-' . $slug($e['name']));
    }
    foreach ($d['monthly'] as $e) {
        if (!in_array($e['cat'], $want, true)) continue;
        if (!empty($e['dates'])) {
            foreach ($e['dates'] as $dt) $add($e, new DateTime($dt, $tz), null, $slug($e['name']) . '-' . $dt);
            continue;
        }
        $wd = $e['rule']['wd']; $n = $e['rule']['n'];
        if (!empty($e['rule']['wk'])) {
            // Weekday of week n, where week 1 starts on the first Monday: falls on day 7(n-1)+1+wd to 7n+wd.
            $first = eh_rhythm_wk_date((int) $from->format('Y'), (int) $from->format('n'), $wd, $n, $tz);
            $days  = implode(',', range(7 * ($n - 1) + 1 + $wd, 7 * $n + $wd));
            $add($e, $first, 'FREQ=MONTHLY;BYDAY=' . $BY[$wd] . ';BYMONTHDAY=' . $days, 'monthly-' . $slug($e['name']));
            continue;
        }
        $first = new DateTime('first ' . ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'][$wd] . ' of ' . $from->format('F Y'), $tz);
        $first->modify('+' . (7 * ($n - 1)) . ' days');
        $add($e, $first, 'FREQ=MONTHLY;BYDAY=' . $n . $BY[$wd], 'monthly-' . $slug($e['name']));
    }
    if (in_array('X', $want, true)) {
        foreach ($d['special'] as $e) $add($e, new DateTime($e['date'], $tz), null, 'special-' . $slug($e['name']) . '-' . $e['date']);
    }
    $L[] = 'END:VCALENDAR';
    return implode("\r\n", array_map('eh_ics_fold', $L)) . "\r\n";
}

function eh_ics_escape($t) {
    return str_replace(["\\", "\r\n", "\n", ',', ';'], ["\\\\", '\\n', '\\n', '\\,', '\\;'], (string) $t);
}

function eh_ics_fold($line) { // keep lines under 75 bytes, as calendar apps expect
    $out = '';
    while (strlen($line) > 74) {
        $cut = 74;
        while ($cut > 0 && (ord($line[$cut]) & 0xC0) === 0x80) $cut--;
        $out .= substr($line, 0, $cut) . "\r\n ";
        $line = substr($line, $cut);
    }
    return $out . $line;
}

/**
 * England & Wales bank holidays for a year, as ['Y-m-d' => name].
 * Worked out from the usual rules, then topped up from gov.uk (cached for a day)
 * so one-off extra days are included too.
 */
function eh_bank_holidays($y) {
    static $memo = [];
    if (isset($memo[$y])) return $memo[$y];
    $tz = new DateTimeZone('Europe/London');
    $o = [];
    $put = function ($d, $n) use (&$o) { $k = $d->format('Y-m-d'); if (!isset($o[$k])) $o[$k] = $n; };
    $mk = fn($m, $d) => new DateTime(sprintf('%04d-%02d-%02d', $y, $m, $d), $tz);
    $wd = fn($d) => (int) $d->format('N') - 1;
    $j = $mk(1, 1); $put($j, 'New Year’s Day');
    if ($wd($j) > 4) $put((clone $j)->modify('next monday'), 'New Year’s Day (substitute)');
    $e = new DateTime(sprintf('%04d-03-21', $y), $tz); $e->modify('+' . eh_easter_days($y) . ' days');
    $put((clone $e)->modify('-2 days'), 'Good Friday');
    $put((clone $e)->modify('+1 day'), 'Easter Monday');
    $put(new DateTime("first monday of May $y", $tz), 'Early May bank holiday');
    $put(new DateTime("last monday of May $y", $tz), 'Spring bank holiday');
    $put(new DateTime("last monday of August $y", $tz), 'Summer bank holiday');
    $c = $mk(12, 25); $put($c, 'Christmas Day'); $put($mk(12, 26), 'Boxing Day');
    if ($wd($c) === 5)     { $put($mk(12, 27), 'Christmas Day (substitute)'); $put($mk(12, 28), 'Boxing Day (substitute)'); }
    elseif ($wd($c) === 6) { $put($mk(12, 27), 'Christmas Day (substitute)'); }
    elseif ($wd($c) === 4) { $put($mk(12, 28), 'Boxing Day (substitute)'); }

    $gov = get_transient('eh_govuk_bank_holidays');
    if ($gov === false) {
        $gov = [];
        $r = wp_remote_get('https://www.gov.uk/bank-holidays.json', ['timeout' => 8]);
        if (!is_wp_error($r) && wp_remote_retrieve_response_code($r) === 200) {
            $j2 = json_decode(wp_remote_retrieve_body($r), true);
            foreach ($j2['england-and-wales']['events'] ?? [] as $ev) $gov[$ev['date']] = $ev['title'];
        }
        set_transient('eh_govuk_bank_holidays', $gov, $gov ? DAY_IN_SECONDS : HOUR_IN_SECONDS);
    }
    foreach ($gov as $k => $n) if (strpos($k, "$y-") === 0 && !isset($o[$k])) $o[$k] = $n;
    ksort($o);
    return $memo[$y] = $o;
}

/** Days after 21 March that Easter Sunday falls (same as PHP's easter_days, which some hosts don't have). */
function eh_easter_days($y) {
    if (function_exists('easter_days')) return easter_days($y);
    $a = $y % 19; $b = intdiv($y, 100); $c = $y % 100; $f = intdiv($b + 8, 25); $g = intdiv($b - $f + 1, 3);
    $h = (19 * $a + $b - intdiv($b, 4) - $g + 15) % 30; $l = (32 + 2 * ($b % 4) + 2 * intdiv($c, 4) - $h - $c % 4) % 7;
    $m = intdiv($a + 11 * $h + 22 * $l, 451); $x = $h + $l - 7 * $m + 114;
    $easter = new DateTime(sprintf('%04d-%02d-%02d', $y, intdiv($x, 31), $x % 31 + 1));
    return (int) (new DateTime("$y-03-21"))->diff($easter)->days;
}

/** Weekday $wd (0 Mon) of week $n, where week 1 starts on the month's first Monday. */
function eh_rhythm_wk_date($y, $m, $wd, $n, $tz) {
    $d = new DateTime(sprintf('%04d-%02d-01', $y, $m), $tz);
    $toMon = (7 - ((int) $d->format('N') - 1)) % 7;      // days from the 1st to the first Monday
    return $d->modify('+' . ($toMon + 7 * ($n - 1) + $wd) . ' days');
}

/**
 * The phone app (/app/) also lives on GitHub (rhythms/app/index.html and sw.js).
 * Every 10 minutes this checks GitHub and, if either file has changed, copies it to the server.
 * Only those two files are ever written, and only from a complete, valid download.
 */
function eh_app_sync() {
    if (get_transient('eh_app_sync_checked')) return;
    set_transient('eh_app_sync_checked', 1, 10 * MINUTE_IN_SECONDS);
    $dir = ABSPATH . 'app/';
    if (!is_dir($dir) && !empty($_SERVER['DOCUMENT_ROOT'])) $dir = rtrim($_SERVER['DOCUMENT_ROOT'], '/') . '/app/';
    if (!is_dir($dir) || !is_writable($dir)) return;
    $base = 'https://steveyjones.github.io/eh-pages/rhythms/app/';
    $want = [
        'index.html' => function ($b) { return strlen($b) > 20000 && stripos($b, '</html>') !== false && strpos($b, 'rhythm.json') !== false; },
        'sw.js'      => function ($b) { return strlen($b) > 200 && strpos($b, 'const VERSION') !== false; },
    ];
    $got = [];
    foreach ($want as $name => $ok) {
        $r = wp_remote_get($base . $name . '?v=' . time(), ['timeout' => 8]);
        if (is_wp_error($r) || wp_remote_retrieve_response_code($r) !== 200) return;
        $body = wp_remote_retrieve_body($r);
        if (!$ok($body)) return;
        $got[$name] = $body;
    }
    $changed = false;
    foreach ($got as $name => $body) { // index.html first, then sw.js (which tells phones to update)
        $path = $dir . $name;
        if (file_exists($path) && md5_file($path) === md5($body)) continue;
        if (file_put_contents($path . '.tmp', $body) !== false && rename($path . '.tmp', $path)) $changed = true;
    }
    if ($changed) update_option('eh_app_synced', current_time('mysql'), false);
}
add_action('init', 'eh_app_sync');
