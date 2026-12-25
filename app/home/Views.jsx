// The two overlays of the other pages: Shift + G the 12 columns, Shift + F the distances. Loaded in the browser only (page.jsx),
// so the address is there; not with ?embed=1.
import ColumnsView from '../emigrants/grid/ColumnsView';
import SpacingView from '../emigrants/grid/SpacingView';

export default function Views() {
  return new URLSearchParams(location.search).get('embed') !== '1' && <><ColumnsView /><SpacingView /></>;
}
