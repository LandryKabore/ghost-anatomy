// The workstation chrome and viewport annotations, laid out like a DICOM viewer: patient top left,
// study top right, zoom and window/level bottom left, mode and status bottom right, orientation
// letters on the edges and a bracket scale bar; frame count, clock and fps in the bars.
// Text is refreshed a few times a second rather than every frame.

const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, '0');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export class Overlay {
  constructor() {
    this.el = $('overlay');
    this.ruler = $('ruler');
    this.frame = 0;
    this.lastText = 0;
    this.cm = 0;
    // A stable accession-style ID for this session.
    const d = new Date();
    this.id = `MRN ${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    $('ovId').textContent = this.id;
  }

  show() {
    this.el.hidden = false;
    $('chrome').hidden = false;
  }

  // state: { mode: 'them'|'me', subjects, status, zoom, pxPerCm, mirror, live, fps }
  update(now, state) {
    this.frame++;
    // The ruler follows every frame (cheap: one custom property), eased so it doesn't jitter.
    if (state.pxPerCm > 0) {
      this.cm = this.cm ? this.cm + (state.pxPerCm - this.cm) * 0.1 : state.pxPerCm;
      // Like a viewer's scale bar, pick the span that gives a readable length on screen.
      const span = [5, 10, 20, 50, 100].find((cm) => cm * this.cm >= 70) ?? 100;
      const len = span * this.cm;
      this.el.style.setProperty('--tick', `${(len / 10).toFixed(2)}px`);
      if (this.ruler.dataset.span !== String(span)) this.ruler.dataset.span = span;
      this.ruler.hidden = len > innerHeight * 0.5;
    } else {
      this.ruler.hidden = true;
      this.cm = 0;
    }
    if (now - this.lastText < 250) return;
    this.lastText = now;

    const self = state.mode === 'me';
    const d = new Date();
    $('ovDate').textContent = `${pad(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    $('ovTime').textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    $('ovFrame').textContent = this.frame;
    $('ovPatient').textContent = self ? 'OPERATOR^SELF' : 'UNKNOWN^SUBJECT';
    $('ovSubjects').textContent = self ? 'Wearer' : `Subjects ${state.subjects}`;
    $('ovStudy').textContent = self ? 'XR Chest PA' : 'XR Whole body AP';
    $('ovMode').textContent = self ? 'Self-diagnostic' : 'Subject scan';
    $('status').textContent = state.status;
    $('ovZoom').textContent = state.zoom.toFixed(2);
    $('fpsLabel').textContent = state.fps ? `${Math.round(state.fps)} fps` : '';
    document.querySelector('.live').textContent = state.live ? 'Live' : 'Preview';
    document.body.classList.toggle('frozen', !state.live);
    // Radiographs show the patient's right on the viewer's left. Facing the camera mirrored, a
    // subject's left side is on screen-left; looking into the wearer's chest, their right is.
    const leftIsR = self || !state.mirror;
    $('mkLeft').textContent = leftIsR ? 'R' : 'L';
    $('mkRight').textContent = leftIsR ? 'L' : 'R';
  }
}
