# European history atlas project facts

- This checkout is the actual atlas repository. GitHub: https://github.com/xiongyi1990/european-history-map.
- Existing Sites identity is authoritative in `.openai/hosting.json`. Preserve its public audience and publish updates to the existing site; do not create a replacement site.
- Continue long-running work from `docs/atlas-update-plan.md`, `docs/atlas-review-ledger.json` and the generated `artifacts/europe-atlas/update-progress.json`. Never infer completion from record counts or course links.
- Run `npm run audit:atlas` after history data changes. Its public compact result is `src/europe/atlas-progress-summary.json`; detailed progress is mirrored to `docs/atlas-node-progress.json` for collaborators and the ignored artifact path for local continuation.
- Keep course full text and the supplied PDF out of source and deployment. `course-chapter-ranges.json` stores only chapter numbers and physical page ranges for reference validation.
- Validate changed data and affected interactions with meaningful Vitest tests, regenerate affected geometry, and run `npm run build`. Browser-check changed UI when available, including returned city state and responsive layout where affected.
- Publication is complete only after GitHub push, Sites source preparation/package, native saved version/deployment success and matching live JS/CSS hashes. Record actual version, commit and remaining limits in release checkpoints. Tokens/credentials stay in session memory and hidden stdin, never files or output.
- Historical reading envelopes, source snapshots, title/claim, effective control and community evidence are distinct. Do not copy neighboring years, add race percentages, or call regional context full Europe coverage.


## 2026年11月28日自动续批：巴尔干八核心、沿海与公国

沿用九个1455—1517明确年末节点，新增8核心与19既有城市×9=171条单年说明，另8条地方事件卡。阶段合计38核心、59城与544条模块记录。1455塞尔维亚分层、1463后波斯尼亚两方据点、摩里亚内陆与威尼斯莫东、克鲁亚1466接堡及1478/1479/1501沿海不同交接、1477瓦拉几亚换位、1517摩尔达维亚幼主和1484两港丧失分别核验。1455/1461基利亚驻军民政仍待核，不沿用1453或提前1465。

课程实读206相关物理1759/1760/1761/1764/1765/1766提取文本，只挂1761/1764背景，不宣称本批查看地图图像。独立来源及日期冲突详见docs/early-modern-balkans.md。来源支持的同一控制阶段不当作各年新文书；税册、宗教建筑、拉丁/阿尔巴尼亚语礼仪与斯拉夫文书均标证据年代，不生成种族或母语比例。2107条旧几何按键内容保留，仅加72阅读包络。全部审核仍partial。

下一批优先独立1479、1495、1512、1516、1519世界节点与跨地域联动，再回补其他地方权力及旧/近现代清单。黑塞哥维那、其他阿尔巴尼亚地方领地、达尔马提亚、各河堡驻军、完整实控疆界与居民语言仍有缺口；每日自动更新继续。

本批验证：6个测试文件共35项不同测试通过，含7项组件导航流程；覆盖审计无引用问题。2179个几何有效且互不重叠，2107条旧记录逐项保留。Chrome实际检查1469波斯尼亚/亚伊采归属与返回，390×844检查1477克鲁亚威尼斯阶段及返回；恢复视野并关闭临时页。初次导航超时后绑定同一空白页恢复。未进行全欧视觉或控制台审计。

最终构建通过，仅既有大包体提示；19个新城市锚点逐一核对固定核心内/外分类通过。发布结果另存版本检查点，尚未以部署替代历史审核。
