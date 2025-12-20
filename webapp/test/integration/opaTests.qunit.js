/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/test/app/testhelloworld/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
