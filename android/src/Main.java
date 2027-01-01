package ke.kaizen.stocksense.v3;
import android.app.*; import android.os.*; import android.content.*; import android.database.Cursor; import android.database.sqlite.*;
import android.net.Uri; import android.webkit.*; import android.print.*; import java.io.*; import java.security.MessageDigest;

public class Main extends Activity {
  WebView web; SQLiteDatabase db; String pending; ValueCallback<Uri[]> picker;
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    db = openOrCreateDatabase("stocksense.db", 0, null);
    db.execSQL("CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY, v TEXT)");
    web = new WebView(this); setContentView(web);
    web.getSettings().setJavaScriptEnabled(true); web.getSettings().setDomStorageEnabled(true);
    web.setWebViewClient(new WebViewClient());
    web.setWebChromeClient(new WebChromeClient() {
      public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (picker != null) picker.onReceiveValue(null);
        picker = cb;
        startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), 1);
        return true;
      }
    });
    web.addJavascriptInterface(new Bridge(), "Android");
    web.loadUrl("file:///android_asset/index.html");
  }
  class Bridge {
    @JavascriptInterface public String load() {
      Cursor c = db.rawQuery("SELECT v FROM kv WHERE k='state'", null);
      try { return c.moveToFirst() ? c.getString(0) : ""¶»§q«^