/* Travel Reimbursement Simulator: Scenarios, Coaching Steps, and Validators
 * Deterministic state rules for the Outdoors Club travel form walkthrough.
 */
(function (root) {
  'use strict';

  function normText(v) {
    return String(v == null ? '' : v).trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function normLoose(v) {
    return normText(v).replace(/[.,]/g, '');
  }

  function parseMoney(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : NaN;
    var s = String(v == null ? '' : v).trim().replace(/[$,\s]/g, '');
    if (!s) return NaN;
    var n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function parseNum(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : NaN;
    var s = String(v == null ? '' : v).trim().replace(/,/g, '').replace(/\s*(mi|miles|km)$/i, '');
    if (!s) return NaN;
    var n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function approxEq(a, b, tol) {
    return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= (tol == null ? 0.011 : tol);
  }

  function isBlank(v) {
    return String(v == null ? '' : v).trim() === '';
  }

  function isValidMapsProof(url, hasFile) {
    if (hasFile) return true;
    var raw = String(url == null ? '' : url).trim();
    if (!raw) return false;
    var pattern = /^(?:https?:\/\/)?(?:www\.)?(?:maps\.google\.com(?:[/?#]|$)|google\.com\/maps(?:[/?#]|$)|goo\.gl\/maps(?:[/?#]|$)|maps\.app\.goo\.gl(?:[/?#]|$))/i;
    return pattern.test(raw);
  }

  var SCENARIOS = [
    {
      id: 'catskills',
      label: '2-Day: Catskills Example Test',
      shortLabel: 'Catskills (2-Day, Default)',
      isDefault: true,
      description: 'A 2-day overnight trip from Binghamton into the Catskills and back at the multi-day rate ($0.30/mi). Practice the full four-leg round trip without halving mileage.',
      clubName: 'Outdoors Club',
      driver: {
        name: 'Jordan Patel',
        address: '44 Murray St, Apt 2B, Binghamton, NY 13905'
      },
      tripType: 'multiday',
      tripTypeLabel: '2-Day Trip',
      isMultiDay: true,
      isRental: false,
      activity: 'Hiking',
      purposeOption: 'Other',
      purposeText: 'Hiking',
      acceptedPurposes: ['hiking', 'camping', 'day hike', 'catskills hike', 'weekend camping', 'backpacking'],
      dates: {
        start: '10/17/2026',
        end: '10/18/2026',
        startTime: '6:30',
        startMeridiem: 'a.m.',
        endTime: '7:30',
        endMeridiem: 'p.m.'
      },
      mode: 'Personal Car',
      acceptedModes: ['personal car'],
      routeDisplay: 'Binghamton, NY → Allaben, NY → Slide Mountain, NY → Allaben, NY → Binghamton, NY',
      acceptedDestinations: ['slide mountain, ny', 'slide mountain', 'allaben, ny', 'allaben'],
      destinationDisplay: 'Slide Mountain, NY',
      legs: [
        { from: 'Binghamton, NY', to: 'Allaben, NY', miles: 68 },
        { from: 'Allaben, NY', to: 'Slide Mountain, NY', miles: 11 },
        { from: 'Slide Mountain, NY', to: 'Allaben, NY', miles: 11 },
        { from: 'Allaben, NY', to: 'Binghamton, NY', miles: 68 }
      ],
      totalMiles: 158,
      rate: 0.30,
      gasReceipted: null,
      gasNotReceipted: 47.40,
      total: 47.40,
      leaveBlank: ['foundation', 'gasReceipted', 'adminAuth'],
      requiresMapsProof: true,
      mapsReadout: {
        defaultUnit: 'mi',
        km: 254,
        mi: 158,
        note: 'Google Maps round trip: 4 legs totaling 158 mi.'
      },
      packetDocs: ['form', 'mapsProof'],
      notes: 'Multi-day trips use the $0.30/mi rate instead of $0.25/mi. Every leg goes on Page 2, and do not divide round-trip mileage in half.'
    },
    {
      id: 'otisco',
      label: '1-Day: Otisco Lake Kayaking',
      shortLabel: 'Otisco Lake (1-Day)',
      isDefault: false,
      description: 'A single-day kayaking trip from Binghamton to Otisco Lake (Marietta, NY) and back at the day-trip rate ($0.25/mi).',
      clubName: 'Outdoors Club',
      driver: {
        name: 'Maya Chen',
        address: '112 Main St, Apt 3A, Binghamton, NY 13905'
      },
      tripType: 'day',
      tripTypeLabel: 'Day Trip',
      isMultiDay: false,
      isRental: false,
      activity: 'Kayaking',
      purposeOption: 'Other',
      purposeText: 'Kayaking',
      acceptedPurposes: ['kayaking', 'paddling', 'otisco lake kayaking'],
      dates: {
        start: '09/20/2026',
        end: '09/20/2026',
        startTime: '8:00',
        startMeridiem: 'a.m.',
        endTime: '5:00',
        endMeridiem: 'p.m.'
      },
      mode: 'Personal Car',
      acceptedModes: ['personal car'],
      routeDisplay: 'Binghamton, NY → Marietta, NY → Binghamton, NY',
      acceptedDestinations: ['marietta, ny', 'marietta', 'otisco lake, ny', 'otisco lake', 'otisco'],
      destinationDisplay: 'Marietta, NY',
      legs: [
        { from: 'Binghamton, NY', to: 'Marietta, NY', miles: 70 },
        { from: 'Marietta, NY', to: 'Binghamton, NY', miles: 70 }
      ],
      totalMiles: 140,
      rate: 0.25,
      gasReceipted: null,
      gasNotReceipted: 35.00,
      total: 35.00,
      leaveBlank: ['foundation', 'gasReceipted', 'adminAuth'],
      requiresMapsProof: true,
      mapsReadout: {
        defaultUnit: 'mi',
        km: 225,
        mi: 140,
        note: 'Google Maps round trip: 2 legs totaling 140 mi.'
      },
      packetDocs: ['form', 'mapsProof'],
      notes: 'Day trips use the $0.25/mi rate. Enter both legs on Page 2.'
    },
    {
      id: 'rental',
      label: 'Rental Car: Receipted Gas',
      shortLabel: 'Rental Car (Receipted)',
      isDefault: false,
      description: 'A club trip using a rental vehicle with a gas receipt. Receipted gas goes on the top gas line and skips Page 2 mileage.',
      clubName: 'Outdoors Club',
      driver: {
        name: 'Devon Brooks',
        address: '87 Oak St, Binghamton, NY 13905'
      },
      tripType: 'day',
      tripTypeLabel: 'Day Trip (Rental)',
      isMultiDay: false,
      isRental: true,
      isInternational: false,
      activity: 'Camping',
      purposeOption: 'Other',
      purposeText: 'Camping / Hiking',
      acceptedPurposes: ['camping', 'hiking', 'camping / hiking', 'camping and hiking'],
      dates: {
        start: '11/01/2026',
        end: '11/01/2026',
        startTime: '7:00',
        startMeridiem: 'a.m.',
        endTime: '6:45',
        endMeridiem: 'p.m.'
      },
      mode: 'Other',
      modeOtherText: 'Rental Car',
      acceptedModes: ['other', 'rental car'],
      routeDisplay: 'Binghamton, NY → Ithaca, NY → Binghamton, NY (Rental vehicle, receipted fuel)',
      acceptedDestinations: ['ithaca, ny', 'ithaca'],
      destinationDisplay: 'Ithaca, NY',
      legs: [],
      totalMiles: 0,
      rate: null,
      gasReceipted: 64.80,
      gasNotReceipted: null,
      total: 64.80,
      leaveBlank: ['foundation', 'gasNotReceipted', 'miles', 'rate', 'adminAuth'],
      requiresMapsProof: false,
      mapsReadout: null,
      packetDocs: ['form', 'receipt'],
      notes: 'Attach the gas receipt. Leave mileage, rate, and Page 2 blank for rental vehicles.'
    }
  ];

  function matchesAcceptedText(input, acceptedList) {
    var n = normLoose(input);
    if (!n) return false;
    for (var i = 0; i < acceptedList.length; i++) {
      var target = normLoose(acceptedList[i]);
      if (n === target || n.indexOf(target) !== -1) return true;
    }
    return false;
  }

  function makeStepResult(fieldResults, okSummary, failSummary) {
    var keys = Object.keys(fieldResults);
    var ok = true;
    for (var i = 0; i < keys.length; i++) {
      if (!fieldResults[keys[i]].ok) {
        ok = false;
        break;
      }
    }
    return {
      ok: ok,
      fieldResults: fieldResults,
      summary: ok ? okSummary : failSummary
    };
  }

  var STEPS = [
    /* Phase 1: Driver */
    {
      id: 'travelerName',
      phase: 1,
      phaseLabel: 'Driver',
      role: 'Driver',
      roleClass: 'role-driver',
      title: 'Enter the driver’s full name',
      tip: 'Use the exact legal name of the person who drove and will receive the reimbursement check.',
      fields: ['travelerName'],
      check: function (state, scenario) {
        var val = normText(state.travelerName);
        var exp = normText(scenario.driver.name);
        var ok = val === exp;
        var msg = ok
          ? 'Driver name matches.'
          : (val ? 'Check spelling. Expected "' + scenario.driver.name + '".' : 'Enter the driver’s full name.');
        return makeStepResult(
          { travelerName: { ok: ok, msg: msg } },
          'Driver name is filled in accurately.',
          'Fix the driver’s name before moving on.'
        );
      }
    },
    {
      id: 'travelerAddr1',
      phase: 1,
      phaseLabel: 'Driver',
      role: 'Driver',
      roleClass: 'role-driver',
      title: 'Enter the driver’s mailing address',
      tip: 'Put the full mailing address on one line (street address, apartment number if any, city, state, and ZIP) so the check goes to the right place. Line 2 is optional and unused.',
      fields: ['travelerAddr1'],
      check: function (state, scenario) {
        var val = normLoose(state.travelerAddr1);
        var exp = normLoose(scenario.driver.address);
        var parts = scenario.driver.address.split(',');
        var streetPart = normLoose(parts[0]);
        var cityPart = parts.length >= 3 ? normLoose(parts[parts.length - 2]) : '';
        var stateZipParts = parts[parts.length - 1].trim().split(/\s+/);
        var statePart = stateZipParts.length >= 2 ? normLoose(stateZipParts[0]) : '';
        var zipMatch = scenario.driver.address.match(/\b\d{5}\b/);
        var ok = val === exp || (
          val.indexOf(streetPart) !== -1 &&
          (!cityPart || val.indexOf(cityPart) !== -1) &&
          (!statePart || val.indexOf(statePart) !== -1) &&
          (!zipMatch || val.indexOf(zipMatch[0]) !== -1)
        );
        var msg = ok
          ? 'Mailing address looks complete.'
          : (val ? 'Put the full address (street, city, state, and ZIP) on this line: ' + scenario.driver.address : 'Enter the driver’s full mailing address on one line.');
        return makeStepResult(
          { travelerAddr1: { ok: ok, msg: msg } },
          'Mailing address is complete.',
          'Complete the driver’s full mailing address on one line.'
        );
      }
    },
    {
      id: 'travelerSig',
      phase: 1,
      phaseLabel: 'Driver',
      role: 'Driver',
      roleClass: 'role-driver',
      title: 'Driver signature',
      tip: 'The driver signs to certify the mileage or receipted expense is accurate before handing the form to the eBoard.',
      fields: ['travelerSig'],
      check: function (state, scenario) {
        var val = normText(state.travelerSig);
        var ok = val.length >= 3;
        var msg = ok
          ? 'Driver signature recorded.'
          : 'Sign with the driver’s name (' + scenario.driver.name + ').';
        return makeStepResult(
          { travelerSig: { ok: ok, msg: msg } },
          'Driver has signed the form.',
          'Add the driver’s signature to continue.'
        );
      }
    },

    /* Phase 2: eBoard Page 1 */
    {
      id: 'club',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Enter the club name',
      tip: 'Always identify the sponsoring club so the funds pull from the right account.',
      fields: ['club'],
      check: function (state, scenario) {
        var val = normText(state.club);
        var ok = val === normText(scenario.clubName) || val.indexOf('outdoors') !== -1;
        var msg = ok
          ? 'Club name entered.'
          : 'Enter "' + scenario.clubName + '".';
        return makeStepResult(
          { club: { ok: ok, msg: msg } },
          'Club name is correct.',
          'Fill in the club name.'
        );
      }
    },
    {
      id: 'foundation',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Foundation account line (leave blank)',
      tip: 'Trap check: Campus Rec fills in the "Foundation Account" line. Do not write anything here.',
      fields: ['foundation'],
      check: function (state) {
        var ok = isBlank(state.foundation);
        var msg = ok
          ? 'Good catch! Left blank for Campus Rec.'
          : 'Leave this blank. Campus Rec fills in the "Foundation Account" line.';
        return makeStepResult(
          { foundation: { ok: ok, msg: msg } },
          '"Foundation Account" line left blank for Campus Rec.',
          'Clear the "Foundation Account" field. Campus Rec fills it in.'
        );
      }
    },
    {
      id: 'destination',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Enter the trip destination',
      tip: 'List the most prominent stop on the trip, or the last stop before returning to Binghamton, in "Destination City and State".',
      fields: ['destination'],
      check: function (state, scenario) {
        var ok = matchesAcceptedText(state.destination, scenario.acceptedDestinations);
        var msg = ok
          ? 'Destination matches the route.'
          : 'Enter the main destination (for example, "' + scenario.destinationDisplay + '").';
        return makeStepResult(
          { destination: { ok: ok, msg: msg } },
          'Destination is clearly listed.',
          'Update the destination to match the route.'
        );
      }
    },
    {
      id: 'purpose',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Select purpose of the trip',
      tip: 'Club trips like Hiking and Camping go under "Other" with the activity written in.',
      fields: ['purposeOther', 'purposeOtherText'],
      check: function (state, scenario) {
        var optOk = Boolean(state.purposeOther) || normText(state.purposeOption) === normText(scenario.purposeOption);
        var rawText = !isBlank(state.purposeOtherText) ? state.purposeOtherText : state.purposeText;
        var textOk = matchesAcceptedText(rawText, scenario.acceptedPurposes);
        var fieldResults = {
          purposeOther: {
            ok: optOk,
            msg: optOk ? '"Other" selected.' : 'Choose "' + scenario.purposeOption + '" for club outdoor trips.'
          },
          purposeOtherText: {
            ok: textOk,
            msg: textOk ? 'Activity matches.' : 'Write the activity (e.g., "' + scenario.purposeText + '").'
          }
        };
        return makeStepResult(
          fieldResults,
          'Purpose is properly marked.',
          'Select "Other" and write in the club activity.'
        );
      }
    },
    {
      id: 'datesTimes',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Enter departure and return dates & times',
      tip: 'Check both a.m./p.m. markers carefully. Multi-day trips have different start and end dates.',
      fields: ['depDate', 'retDate', 'depTime', 'depAm', 'depTimePm', 'depPm', 'retTime', 'retAm', 'retTimePm', 'retPm'],
      check: function (state, scenario) {
        var d = scenario.dates;
        var sDateVal = !isBlank(state.depDate) ? state.depDate : state.startDate;
        var eDateVal = !isBlank(state.retDate) ? state.retDate : state.endDate;
        var sMer = normLoose(state.startMeridiem);
        if (!sMer) {
          if (state.depPm && !state.depAm) sMer = 'pm';
          else if (state.depAm && !state.depPm) sMer = 'am';
        }
        var eMer = normLoose(state.endMeridiem);
        if (!eMer) {
          if (state.retPm && !state.retAm) eMer = 'pm';
          else if (state.retAm && !state.retPm) eMer = 'am';
        }
        var expSMer = normLoose(d.startMeridiem);
        var expEMer = normLoose(d.endMeridiem);

        var sTimeRaw = state.startTime;
        if (isBlank(sTimeRaw)) {
          sTimeRaw = (sMer === 'pm' ? state.depTimePm : state.depTime);
          if (isBlank(sTimeRaw)) {
            sTimeRaw = !isBlank(state.depTimePm) ? state.depTimePm : state.depTime;
          }
        }
        var eTimeRaw = state.endTime;
        if (isBlank(eTimeRaw)) {
          eTimeRaw = (eMer === 'pm' ? state.retTimePm : state.retTime);
          if (isBlank(eTimeRaw)) {
            eTimeRaw = !isBlank(state.retTimePm) ? state.retTimePm : state.retTime;
          }
        }

        if (!sMer) {
          if (!isBlank(state.depTimePm) && isBlank(state.depTime)) sMer = 'pm';
          else if (!isBlank(state.depTime) && isBlank(state.depTimePm)) sMer = 'am';
        }
        if (!eMer) {
          if (!isBlank(state.retTimePm) && isBlank(state.retTime)) eMer = 'pm';
          else if (!isBlank(state.retTime) && isBlank(state.retTimePm)) eMer = 'am';
        }

        var sDateOk = normText(sDateVal) === normText(d.start);
        var eDateOk = normText(eDateVal) === normText(d.end);
        var sTimeOk = normText(sTimeRaw) === normText(d.startTime);
        var eTimeOk = normText(eTimeRaw) === normText(d.endTime);
        var sMerOk = sMer === expSMer;
        var eMerOk = eMer === expEMer;
        var fieldResults = {
          depDate: { ok: sDateOk, msg: sDateOk ? 'Start date matches.' : 'Expected ' + d.start + '.' },
          retDate: { ok: eDateOk, msg: eDateOk ? 'End date matches.' : 'Expected ' + d.end + '.' },
          startTime: { ok: sTimeOk, msg: sTimeOk ? 'Start time matches.' : 'Expected ' + d.startTime + ' ' + d.startMeridiem + '.' },
          startMeridiem: { ok: sMerOk, msg: sMerOk ? 'Start a.m./p.m. matches.' : 'Expected ' + d.startMeridiem + '.' },
          endTime: { ok: eTimeOk, msg: eTimeOk ? 'End time matches.' : 'Expected ' + d.endTime + ' ' + d.endMeridiem + '.' },
          endMeridiem: { ok: eMerOk, msg: eMerOk ? 'End a.m./p.m. matches.' : 'Expected ' + d.endMeridiem + '.' }
        };
        return makeStepResult(
          fieldResults,
          'Dates and times are accurate.',
          'Check the trip dates, times, or a.m./p.m. selections.'
        );
      }
    },
    {
      id: 'mode',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Select mode of transportation',
      tip: scenarioHintMode(),
      fields: ['modeCar', 'modeVan', 'modeOtherText'],
      check: function (state, scenario) {
        var resolvedMode = normText(state.mode);
        if (!resolvedMode) {
          if (state.modeCar) resolvedMode = 'personal car';
          else if (state.modeVan) resolvedMode = 'van';
        }
        if (scenario.isRental) {
          var valRental = resolvedMode;
          var otherText = normText(state.modeOtherText);
          var otherTextOk = otherText.indexOf('rental') !== -1 || otherText.indexOf('other') !== -1;
          var rentalOk = valRental !== 'van' && valRental !== 'personal car' && otherTextOk;
          var rentalMsg = rentalOk
            ? 'Mode of transportation matches ("' + String(state.modeOtherText).trim() + '").'
            : (valRental === 'van'
              ? 'Do not select "Van" for a rental car trip. Write in "Rental Car" next to Van.'
              : (valRental === 'personal car'
                ? 'Do not select "Personal Car" for a rental car trip. Write in "Rental Car" next to Van.'
                : 'Write "Rental Car" in the blank next to "Van".'));
          return makeStepResult(
            { modeOtherText: { ok: rentalOk, msg: rentalMsg } },
            'Transportation mode selected.',
            'Write in "Rental Car" next to Van for the rental car trip.'
          );
        }

        var val = resolvedMode;
        var ok = false;
        for (var i = 0; i < scenario.acceptedModes.length; i++) {
          if (val === normText(scenario.acceptedModes[i])) {
            ok = true;
            break;
          }
        }
        var msg = ok
          ? 'Mode of transportation matches.'
          : 'Select "' + scenario.acceptedModes.join('" or "') + '".';
        return makeStepResult(
          { mode: { ok: ok, msg: msg } },
          'Transportation mode selected.',
          'Pick the correct mode of transportation.'
        );
      }
    },
    {
      id: 'gasSection',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Complete the gas & mileage section',
      tip: 'Use "Total Mileage (GAS)- Receipted" only for rental or receipted fuel. For personal cars, leave it blank and calculate "Total Mileage- Not Receipted" as miles × rate.',
      fields: ['gasReceipted', 'gasNotReceipted', 'miles', 'rate'],
      check: function (state, scenario) {
        if (scenario.isRental) {
          var recNum = parseMoney(state.gasReceipted);
          var recOk = approxEq(recNum, scenario.gasReceipted, 0.01);
          var notRecBlank = isBlank(state.gasNotReceipted);
          var milesBlank = isBlank(state.miles);
          var rateBlank = isBlank(state.rate);
          return makeStepResult(
            {
              gasReceipted: {
                ok: recOk,
                msg: recOk ? '"Total Mileage (GAS)- Receipted" matches the $' + scenario.gasReceipted.toFixed(2) + ' receipt.' : 'Enter $' + scenario.gasReceipted.toFixed(2) + ' on "Total Mileage (GAS)- Receipted".'
              },
              gasNotReceipted: {
                ok: notRecBlank,
                msg: notRecBlank ? 'Left blank as required for receipted fuel.' : 'Leave "Total Mileage- Not Receipted" blank on a rental car trip.'
              },
              miles: {
                ok: milesBlank,
                msg: milesBlank ? 'Left blank as required.' : 'Leave miles blank when claiming receipted gas.'
              },
              rate: {
                ok: rateBlank,
                msg: rateBlank ? 'Left blank as required.' : 'Leave rate blank when claiming receipted gas.'
              }
            },
            'Rental receipted gas section is correct.',
            'For rental cars, put fuel on "Total Mileage (GAS)- Receipted" and leave mileage fields blank.'
          );
        }

        var gasRecBlank = isBlank(state.gasReceipted);
        var milesNum = parseNum(state.miles);
        var rateNum = parseMoney(state.rate);
        var gasNotNum = parseMoney(state.gasNotReceipted);

        var milesOk = approxEq(milesNum, scenario.totalMiles, 0.01);
        var milesMsg = '';
        if (milesOk) {
          milesMsg = 'Total round-trip miles match (' + scenario.totalMiles + ' mi).';
        } else if (approxEq(milesNum, scenario.totalMiles / 2, 0.5)) {
          milesMsg = 'Do not halve round-trip mileage. Enter the full ' + scenario.totalMiles + ' mi.';
        } else {
          milesMsg = 'Enter the full round-trip total: ' + scenario.totalMiles + ' mi.';
        }

        var rateOk = approxEq(rateNum, scenario.rate, 0.001);
        var rateMsg = rateOk
          ? 'Mileage rate matches ($' + scenario.rate.toFixed(2) + '/mi).'
          : (scenario.isMultiDay
            ? 'Multi-day trips use $0.30/mi.'
            : 'Day trips use $0.25/mi.');

        var gasNotOk = approxEq(gasNotNum, scenario.gasNotReceipted, 0.01);
        var gasNotMsg = gasNotOk
          ? 'Unreceipted gas matches ' + scenario.totalMiles + ' × $' + scenario.rate.toFixed(2) + ' = $' + scenario.gasNotReceipted.toFixed(2) + '.'
          : 'Multiply ' + scenario.totalMiles + ' mi × $' + scenario.rate.toFixed(2) + ' = $' + scenario.gasNotReceipted.toFixed(2) + '.';

        return makeStepResult(
          {
            gasReceipted: {
              ok: gasRecBlank,
              msg: gasRecBlank ? 'Left blank for personal-car mileage.' : 'Leave "Total Mileage (GAS)- Receipted" blank on personal-car mileage trips.'
            },
            miles: { ok: milesOk, msg: milesMsg },
            rate: { ok: rateOk, msg: rateMsg },
            gasNotReceipted: { ok: gasNotOk, msg: gasNotMsg }
          },
          'Gas and mileage math is spot on.',
          'Review the gas lines, mileage, and rate.'
        );
      }
    },
    {
      id: 'total',
      phase: 2,
      phaseLabel: 'eBoard Page 1',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Calculate the total reimbursement',
      tip: 'Add up the claimed expense lines for "TOTAL TRAVEL RELATED EXPENSES". Double-check rounding to the nearest cent.',
      fields: ['grandTotal'],
      check: function (state, scenario) {
        var val = parseMoney(!isBlank(state.grandTotal) ? state.grandTotal : state.total);
        var ok = approxEq(val, scenario.total, 0.01);
        var msg = ok
          ? '"TOTAL TRAVEL RELATED EXPENSES" matches $' + scenario.total.toFixed(2) + '.'
          : 'Expected "TOTAL TRAVEL RELATED EXPENSES": $' + scenario.total.toFixed(2) + '.';
        return makeStepResult(
          { grandTotal: { ok: ok, msg: msg } },
          '"TOTAL TRAVEL RELATED EXPENSES" is correct.',
          'Fix the "TOTAL TRAVEL RELATED EXPENSES" amount.'
        );
      }
    },

    /* Phase 3: eBoard Page 2 */
    {
      id: 'mileageTable',
      phase: 3,
      phaseLabel: 'eBoard Page 2',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Complete the Page 2 mileage table',
      tip: 'For personal-car trips, list every leg of the trip in order and sum them in "TOTAL MILES TRAVELED". For rental-car receipted gas, leave Page 2 blank.',
      fields: ['legs', 'tableTotalMiles'],
      check: function (state, scenario) {
        var rows = Array.isArray(state.legs) ? state.legs : [];
        var nonEmptyRows = rows.filter(function (r) {
          return !isBlank(r.from) || !isBlank(r.to) || !isBlank(r.miles);
        });

        if (scenario.isRental) {
          var blankOk = nonEmptyRows.length === 0;
          return makeStepResult(
            {
              mileageTable: {
                ok: blankOk,
                msg: blankOk
                  ? 'Page 2 left blank as required for receipted rental fuel.'
                  : 'Leave Page 2 blank when submitting receipted rental car gas.'
              }
            },
            'Page 2 correctly left blank for rental trip.',
            'Clear the Page 2 mileage rows for a receipted rental trip.'
          );
        }

        if (nonEmptyRows.length !== scenario.legs.length) {
          return makeStepResult(
            {
              mileageTable: {
                ok: false,
                msg: 'Enter all ' + scenario.legs.length + ' legs of the route (found ' + nonEmptyRows.length + ').'
              }
            },
            'All mileage legs entered.',
            'Add every leg of the route to Page 2.'
          );
        }

        var sum = 0;
        var badLeg = null;
        for (var i = 0; i < scenario.legs.length; i++) {
          var exp = scenario.legs[i];
          var got = nonEmptyRows[i];
          var fromOk = normLoose(got.from).indexOf(normLoose(exp.from.split(',')[0])) !== -1;
          var toOk = normLoose(got.to).indexOf(normLoose(exp.to.split(',')[0])) !== -1;
          var mNum = parseNum(got.miles);
          var mOk = approxEq(mNum, exp.miles, 0.01);
          if (Number.isFinite(mNum)) sum += mNum;
          if (!fromOk || !toOk || !mOk) {
            badLeg = 'Leg ' + (i + 1) + ' should be ' + exp.from + ' → ' + exp.to + ' (' + exp.miles + ' mi).';
            break;
          }
        }

        var sumOk = approxEq(sum, scenario.totalMiles, 0.01);
        var ok = !badLeg && sumOk;
        var msg = ok
          ? 'All ' + scenario.legs.length + ' legs match and total ' + scenario.totalMiles + ' mi.'
          : (badLeg || 'Leg miles should add up to ' + scenario.totalMiles + ' mi in "TOTAL MILES TRAVELED".');

        return makeStepResult(
          { mileageTable: { ok: ok, msg: msg } },
          'Page 2 mileage log is complete and accurate.',
          'Review the legs and mileage on Page 2.'
        );
      }
    },
    {
      id: 'mapsProof',
      phase: 3,
      phaseLabel: 'eBoard Page 2',
      role: 'eBoard',
      roleClass: 'role-eboard',
      title: 'Attach Google Maps proof',
      tip: 'For personal-car mileage trips, paste a valid Google Maps link or upload a route screenshot. Rental receipted gas trips attach the gas receipt instead.',
      fields: ['mapsProof'],
      check: function (state, scenario) {
        if (!scenario.requiresMapsProof) {
          return makeStepResult(
            {
              mapsProof: {
                ok: true,
                msg: 'Not required for rental receipted gas (attach the gas receipt in the packet).'
              }
            },
            'Maps proof not required for this rental trip.',
            ''
          );
        }

        var mapsUrlVal = !isBlank(state.mapsUrl) ? state.mapsUrl : state.mapsLink;
        var hasMapsImg = Boolean(state.hasMapsFile || state.hasMapsImage);
        var ok = isValidMapsProof(mapsUrlVal, hasMapsImg);
        var msg = ok
          ? (hasMapsImg ? 'Route screenshot attached.' : 'Valid Google Maps link attached.')
          : 'Paste a Google Maps URL (e.g., maps.google.com or maps.app.goo.gl) or upload a screenshot.';
        return makeStepResult(
          { mapsProof: { ok: ok, msg: msg } },
          'Google Maps proof is attached.',
          'Attach a Google Maps link or screenshot before moving on.'
        );
      }
    },

    /* Phase 4: President & Hand-In */
    {
      id: 'presidentSig',
      phase: 4,
      phaseLabel: 'President & Hand-In',
      role: 'President',
      roleClass: 'role-president',
      title: 'Club President signature',
      tip: 'The Club President (e.g., Firstname Lastname) reviews the finished packet and signs "Club President Name and Authorization Signature" to approve club spending.',
      fields: ['presidentSig'],
      check: function (state) {
        var val = normText(state.presidentSig);
        var ok = val === 'firstname lastname' || val.length >= 2;
        var msg = ok
          ? '"Club President Name and Authorization Signature" recorded.'
          : 'Add the Club President’s signature (e.g., Firstname Lastname) on "Club President Name and Authorization Signature" to approve the form.';
        return makeStepResult(
          { presidentSig: { ok: ok, msg: msg } },
          'President has approved the form.',
          'Sign as Club President before handing in.'
        );
      }
    },
    {
      id: 'adminAuth',
      phase: 4,
      phaseLabel: 'President & Hand-In',
      role: 'President',
      roleClass: 'role-president',
      title: 'Campus Rec authorization line (leave blank)',
      tip: 'Trap check: Campus Rec signs "Club Sports Administrative Authorization" after submission. Leave it blank.',
      fields: ['adminAuth'],
      check: function (state) {
        var ok = isBlank(state.adminAuth);
        var msg = ok
          ? 'Good catch! Left blank for Campus Rec.'
          : 'Leave this blank. Campus Rec signs "Club Sports Administrative Authorization".';
        return makeStepResult(
          { adminAuth: { ok: ok, msg: msg } },
          '"Club Sports Administrative Authorization" left blank for Campus Rec.',
          'Clear the "Club Sports Administrative Authorization" field.'
        );
      }
    },
    {
      id: 'packetChecklist',
      phase: 4,
      phaseLabel: 'President & Hand-In',
      role: 'Hand-In',
      roleClass: 'role-handin',
      title: 'Final packet checklist',
      tip: 'Confirm every required piece is clipped together. Log it on the Budget Sheet before submitting to Club Sports, then the President submits to Club Sports.',
      fields: ['chkMaps', 'chkMonday', 'chkBudget', 'chkFriday'],
      check: function (state, scenario) {
        var checks = state.packetChecklist;
        var ok;
        var msg;
        if (checks) {
          var formOk = Boolean(checks.form);
          var proofOk = scenario.isRental ? Boolean(checks.receipt) : Boolean(checks.mapsProof);
          ok = formOk && proofOk;
          msg = ok
            ? 'Packet is complete. Log it on the Budget Sheet first, then the President submits to Club Sports.'
            : (scenario.isRental
              ? 'Check off both the signed form and the gas receipt.'
              : 'Check off both the signed form and the Google Maps proof.');
        } else {
          var mapsOk = scenario.isRental ? true : Boolean(state.chkMaps);
          ok = mapsOk && Boolean(state.chkMonday) && Boolean(state.chkBudget) && Boolean(state.chkFriday);
          msg = ok
            ? 'Packet is complete. Log it on the Budget Sheet first, then the President submits to Club Sports.'
            : (scenario.isRental
              ? 'Check off Monday turn-in, Budget Sheet logging, and Friday Club Sports submission.'
              : 'Check off all four submission packet items.');
        }
        return makeStepResult(
          { packetChecklist: { ok: ok, msg: msg } },
          'Packet checklist complete! Log it on the Budget Sheet before the President submits to Club Sports.',
          'Check off every required packet item.'
        );
      }
    }
  ];

  function scenarioHintMode() {
    return 'Pick the vehicle type used on the trip ("Personal Car" for mileage trips; for a rental car, do not pick "Van" — type "Rental Car" next to Van).';
  }

  root.isValidMapsProof = isValidMapsProof;
  root.TRAVEL_SIM_SCENARIOS = SCENARIOS;
  root.TRAVEL_SIM_STEPS = STEPS;
})(window);
