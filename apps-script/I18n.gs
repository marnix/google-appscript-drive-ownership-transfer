/**
 * Localization.
 *
 * Language is chosen from the end user's locale (Session.getActiveUserLocale):
 * anything starting with "nl" -> Dutch, everything else -> English.
 * A LANG_OVERRIDE script property ("nl" or "en") forces a language for testing.
 */

var I18N = {
  nl: {
    appTitle: 'Eigendom overdragen (Google Drive)',
    intro: 'Met deze pagina draagt u het eigendom van uw Google Drive-bestanden en -mappen over aan de organisatie.',
    signedIn: 'Ingelogd als',
    accountHint: 'Gebruik het account dat eigenaar is van de bestanden.',
    switchAccount: 'Ander account gebruiken',
    target: 'Eigendom wordt aangeboden aan',
    scope: 'Bereik',
    scopeOrgFolders: 'Bestanden en mappen die u bezit binnen mappen van de organisatie',
    nothingMoves: 'Er verandert nu niets. U blijft eigenaar totdat de organisatie de overdracht accepteert. Voor elk bestand of elke map wordt afzonderlijk een aanbieding gedaan en ontvangt de organisatie een e-mail.',
    roleNote: 'Na acceptatie wordt uw rol \u2018bewerker\u2019.',
    countButton: 'Aantal bestanden en mappen bepalen',
    counting: 'Bezig met tellen\u2026',
    countLabel: 'Over te dragen bestanden en mappen: {n}',
    previewTitle: 'Mappen en bestanden die worden aangeboden, met aantal over te dragen bestanden en mappen:',
    filesSummary: '{n} bestand(en)',
    understand: 'Ik begrijp dat er voor elk bestand of elke map afzonderlijk een eigendomsoverdracht wordt aangeboden.',
    offerButton: 'Eigendom aanbieden',
    continueButton: 'Doorgaan',
    offering: 'Bezig met aanbieden\u2026',
    progress: '{processed} van {total} verwerkt \u00b7 {offered} aangeboden \u00b7 {skipped} overgeslagen \u00b7 {errors} fouten',
    done: 'Klaar',
    resultSummary: '{offered} aangeboden \u00b7 {skipped} overgeslagen \u00b7 {errors} fouten',
    doneNote: 'De organisatie ziet de aanbiedingen in Drive via de zoekopdracht pendingowner:me en accepteert ze later.',
    needCheck: 'Vink eerst het vakje aan.',
    errorSelfTarget: 'U bent ingelogd als het doelaccount (de organisatie). Deze pagina is bedoeld voor het account dat de bestanden overdraagt, niet voor de organisatie zelf. Er wordt niets aangeboden.',
    errorNoTarget: 'Kon het doelaccount niet bepalen. Laat de beheerder setup() uitvoeren in het script.',
    errorGeneric: 'Er is iets misgegaan: {msg}',
    errorTitle: 'Fout',
    reload: 'Opnieuw',
    scanning: 'Bezig met scannen\u2026 {found} gevonden, {scanned} mappen doorzocht, {pending} nog te doorzoeken, {skip} al aangeboden',
    scanningAccept: 'Bezig met zoeken\u2026 {checked} gecontroleerd, {found} met aanbieding, {bytes}',
    noScan: 'Scan de bestanden en mappen eerst via \u2018Aantal bestanden en mappen bepalen\u2019.',
    errorSelfTarget: 'U bent ingelogd als het doelaccount (de organisatie). Deze pagina is bedoeld voor het account dat de bestanden overdraagt, niet voor de organisatie zelf. Er wordt niets aangeboden.',
    errorNoTarget: 'Kon het doelaccount niet bepalen. Laat de beheerder setup() uitvoeren in het script.',
    errorGeneric: 'Er is iets misgegaan: {msg}',
    errorTitle: 'Fout',
    reload: 'Opnieuw',
    scanning: 'Bezig met scannen\u2026 {found} gevonden, {scanned} mappen doorzocht, {pending} nog te doorzoeken, {skip} al aangeboden',
    scanningAccept: 'Bezig met zoeken\u2026 {checked} gecontroleerd, {found} met aanbieding, {bytes}',
    noScan: 'Scan de bestanden en mappen eerst via \u2018Aantal bestanden en mappen bepalen\u2019.',
    tooMany: 'Te veel bestanden en mappen voor \u00e9\u00e9n opdracht; de taak is te groot.',
    jobActive: 'Er lijkt al een taak bezig te zijn. Wacht even of gebruik "Opnieuw beginnen" als de taak vastloopt.',
    jobSuperseded: 'Deze taak is vervangen door een nieuwe run. Vernieuw de pagina.',
    jobExpired: 'De taak is verlopen of niet gevonden. Begin opnieuw.',
    resetJob: 'Opnieuw beginnen (vorige taak wissen)',
    resetJobConfirm: 'Weet u zeker dat u de vorige taak wilt wissen en opnieuw wilt beginnen? Doe dit alleen als de vorige taak vastloopt.',
    jobRecent: 'Er lijkt nog een recente taak actief te zijn ({seconds}s geleden bijgewerkt, fase: {phase}). Als u doorgaat, kan dat de lopende taak verstoren.',
    jobStale: 'Er is een vorige taak gevonden ({seconds}s geleden bijgewerkt, fase: {phase}). Deze lijkt vastgelopen; u kunt opnieuw beginnen.',
    accepting: 'Bezig met accepteren\u2026',
    // Accept mode
    appTitleAccept: 'Eigendom accepteren (Google Drive)',
    introAccept: 'Als organisatieaccount kunt u hier eigendomsoverdrachten accepteren die aan u zijn aangeboden.',
    accountHintAccept: 'U bent ingelogd als het organisatieaccount dat de aanbiedingen accepteert.',
    noticeAccept: 'Na acceptatie worden de bestanden eigendom van het organisatieaccount. De originele eigenaar krijgt (directe) rechten verwijderd, maar indirect overgeërfde rechten blijven behouden.',
    countButtonAccept: 'Inkomende aanbiedingen zoeken',
    countLabelAccept: 'Aanbiedingen aan u: {n} ({bytes})',
    previewTitleAccept: 'Bestanden/mappen met een aanbieding aan u:',
    offerButtonAccept: 'Eigendom accepteren',
    understandAccept: 'Ik begrijp dat de bestanden na acceptatie eigendom van het organisatieaccount worden.',
    resultSummaryAccept: '{accepted} geaccepteerd \u00b7 {skipped} overgeslagen \u00b7 {errors} fouten',
    acceptQuotaBlocked: 'Acceptatie gestopt: het opslagquotum van het organisatieaccount lijkt vol. Maak ruimte vrij en probeer daarna opnieuw. (Oorspronkelijke fout: {msg})',
    quotaBlockedNote: 'Acceptatie is gestopt omdat het opslagquotum van het organisatieaccount vol lijkt. Maak ruimte vrij en start daarna opnieuw om de resterende aanbiedingen te accepteren.',
    doneNoteAccept: 'Acceptatie is voltooid.'
  },
  en: {
    appTitle: 'Drive ownership transfer',
    intro: 'This page offers the ownership of your Google Drive files and folders to the organization.',
    signedIn: 'Signed in as',
    accountHint: 'Use the account that owns the files.',
    switchAccount: 'Use another account',
    target: 'Ownership is offered to',
    scope: 'Scope',
    scopeOrgFolders: 'Files and folders you own inside the organization\'s folders',
    nothingMoves: 'Nothing changes yet. You remain the owner until the organization accepts the transfer. Each object is offered separately and the organization receives an email for it.',
    roleNote: 'After acceptance your role becomes \u2018editor\u2019.',
    countButton: 'Count files and folders',
    counting: 'Counting\u2026',
    countLabel: 'Files and folders to hand over: {n}',
    previewTitle: 'Folders and files that will be offered, with the number of items per folder:',
    filesSummary: '{n} file(s)',
    understand: 'I understand that a separate ownership transfer is offered for each file and folder.',
    offerButton: 'Offer ownership',
    continueButton: 'Continue',
    offering: 'Working\u2026',
    progress: '{processed} of {total} processed \u00b7 {offered} offered \u00b7 {skipped} skipped \u00b7 {errors} errors',
    done: 'Done',
    resultSummary: '{offered} offered \u00b7 {skipped} skipped \u00b7 {errors} errors',
    doneNote: 'The organization sees the offers in Drive by searching pendingowner:me and accepts them later.',
    needCheck: 'Tick the box first.',
    errorSelfTarget: 'You are signed in as the target account (the organization). This page is for the account handing over the files, not the organization itself. Nothing is offered.',
    errorNoTarget: 'Could not determine the target account. Ask the administrator to run setup() in the script.',
    errorGeneric: 'Something went wrong: {msg}',
    errorTitle: 'Error',
    reload: 'Reload',
    scanning: 'Scanning\u2026 {found} found, {scanned} folders searched, {pending} to go, {skip} already offered',
    scanningAccept: 'Searching\u2026 {checked} checked, {found} with offer, {bytes}',
    noScan: 'Scan the files and folders first via \u2018Count files and folders\u2019.',
    tooMany: 'Too many files and folders for a single job; the task is too large.',
    jobActive: 'A job already appears to be in progress. Wait a moment or use "Start fresh" if it is stuck.',
    jobSuperseded: 'This job was replaced by a new run. Reload the page.',
    jobExpired: 'The job expired or was not found. Start again.',
    resetJob: 'Start fresh (clear previous job)',
    resetJobConfirm: 'Are you sure you want to clear the previous job and start fresh? Only do this if the previous job is stuck.',
    jobRecent: 'A recent job still appears active (updated {seconds}s ago, phase: {phase}). Replacing it may disrupt the running job.',
    jobStale: 'A previous job was found (updated {seconds}s ago, phase: {phase}). It looks stuck; you can start fresh.',
    accepting: 'Accepting\u2026',
    // Accept mode
    appTitleAccept: 'Accept ownership (Google Drive)',
    introAccept: 'As the organization account, you can accept pending ownership transfers offered to you.',
    accountHintAccept: 'You are signed in as the organization account that will accept offers.',
    noticeAccept: 'After acceptance, the files/folders will be owned by the organization account. Direct permissions of the original owner(s) will be removed, but inherited permissions from parent folders will remain.',
    countButtonAccept: 'Find incoming offers',
    countLabelAccept: 'Offers to you: {n} ({bytes})',
    previewTitleAccept: 'Files/folders with a pending offer to you:',
    offerButtonAccept: 'Accept ownership',
    understandAccept: 'I understand that after acceptance these items become owned by the organization account.',
    resultSummaryAccept: '{accepted} accepted \u00b7 {skipped} skipped \u00b7 {errors} errors',
    acceptQuotaBlocked: 'Acceptance stopped: the organization account storage quota appears to be full. Free up space, then try again. (Original error: {msg})',
    quotaBlockedNote: 'Acceptance stopped because the organization account storage quota appears to be full. Free up space, then start again to accept the remaining offers.',
    doneNoteAccept: 'Acceptance completed.'
  }
};

function currentLang_() {
  var override = PropertiesService.getScriptProperties().getProperty('LANG_OVERRIDE');
  if (override && I18N[override]) return override;
  var loc = '';
  try { loc = Session.getActiveUserLocale() || ''; } catch (e) { loc = ''; }
  loc = String(loc).toLowerCase();
  return loc.indexOf('nl') === 0 ? 'nl' : 'en';
}

function strings_() {
  return I18N[currentLang_()];
}

function t_(key, subs) {
  var lang = currentLang_();
  var s = I18N[lang][key];
  if (s == null) s = I18N.en[key];
  if (s == null) s = key;
  if (subs) {
    Object.keys(subs).forEach(function (k) {
      s = s.split('{' + k + '}').join(String(subs[k]));
    });
  }
  return s;
}
