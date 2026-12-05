from retrieval.search import HybridPolicyRetriever

TEST_QUERIES = [
    # 1-4: PM-JAY & Orthopaedics (Knee Replacement)
    {"query": "knee replacement PM-JAY SB040 criteria", "expected_issuer": "NHA", "expected_code": "SB040"},
    {"query": "Kellgren-Lawrence Grade 3 or 4 osteoarthritic knee joint", "expected_issuer": "NHA", "expected_code": "SB040"},
    {"query": "conservative therapy knee osteoarthritis physiotherapy 3 months", "expected_issuer": "ICMR", "expected_code": "TKR"},
    {"query": "unilateral total knee replacement package rate", "expected_issuer": "NHA", "expected_code": "SB040"},
    
    # 5-8: Cataract & Ophthalmology
    {"query": "cataract surgery PM-JAY SE020A package rate", "expected_issuer": "NHA", "expected_code": "SE020A"},
    {"query": "visual acuity 6/18 A-scan biometry keratometry cataract", "expected_issuer": "NHA", "expected_code": "SE020A"},
    {"query": "phacoemulsification day care coverage star health", "expected_issuer": "Star Health", "expected_code": "CATARACT"},
    {"query": "cataract 24 months specific waiting period exclusion", "expected_issuer": "Star Health", "expected_code": "CATARACT"},
    
    # 9-12: PTCA & Cardiology
    {"query": "coronary angioplasty PTCA SC012 PM-JAY stent rate", "expected_issuer": "NHA", "expected_code": "SC012"},
    {"query": "coronary angiography 70 percent stenosis LAD", "expected_issuer": "NHA", "expected_code": "SC012"},
    {"query": "troponin I cardiac biomarkers ECG angioplasty pre-auth", "expected_issuer": "HDFC ERGO", "expected_code": "PTCA"},
    {"query": "drug eluting stent NPPA ceiling price PTCA", "expected_issuer": "NHA", "expected_code": "SC012"},
    
    # 13-16: Hemodialysis & Nephrology
    {"query": "maintenance hemodialysis session SN001 PM-JAY package", "expected_issuer": "NHA", "expected_code": "SN001"},
    {"query": "ESRD eGFR 15 ml/min AV fistula nephrologist note dialysis", "expected_issuer": "NHA", "expected_code": "SN001"},
    {"query": "ICMR hemodialysis indications uremic signs hyperkalemia", "expected_issuer": "ICMR", "expected_code": "HEMODIALYSIS"},
    {"query": "hemodialysis day care treatments registered hospital", "expected_issuer": "Star Health", "expected_code": "HEMODIALYSIS"},
    
    # 17-20: C-Section & IRDAI Cashless Regulations
    {"query": "caesarean section LSCS SG022 high risk delivery indication", "expected_issuer": "NHA", "expected_code": "SG022"},
    {"query": "ICMR indications caesarean uterine rupture fetal distress", "expected_issuer": "ICMR", "expected_code": "C_SECTION"},
    {"query": "cashless pre-authorization 1 hour turnaround time IRDAI", "expected_issuer": "IRDAI", "expected_code": "ALL_PILOT"},
    {"query": "final discharge authorization 3 hours room rent penalty IRDAI", "expected_issuer": "IRDAI", "expected_code": "ALL_PILOT"}
]

def evaluate_retrieval():
    retriever = HybridPolicyRetriever()
    hits_at_1 = 0
    hits_at_5 = 0
    results_detail = []

    for t in TEST_QUERIES:
        q = t["query"]
        expected_issuer = t["expected_issuer"]
        expected_code = t["expected_code"]
        
        matches = retriever.search(q, filters={"jurisdiction": "IN"}, k=5)
        
        hit_1 = False
        hit_5 = False
        top_match_title = matches[0]["citation"].title if matches else "No Match"
        top_match_section = matches[0]["citation"].section if matches else "None"
        
        for idx, m in enumerate(matches):
            c = m["citation"]
            issuer_match = (expected_issuer.lower() in c.issuer.lower() or expected_issuer.lower() in c.title.lower())
            code_match = expected_code in c.section or expected_code in c.text
            
            if issuer_match or code_match:
                hit_5 = True
                if idx == 0:
                    hit_1 = True
                break
                
        if hit_1:
            hits_at_1 += 1
        if hit_5:
            hits_at_5 += 1
            
        results_detail.append({
            "query": q,
            "expected_issuer": expected_issuer,
            "expected_code": expected_code,
            "top_match": f"{top_match_title} | {top_match_section}",
            "hit_at_5": hit_5
        })

    hit_rate_5 = (hits_at_5 / len(TEST_QUERIES)) * 100.0
    hit_rate_1 = (hits_at_1 / len(TEST_QUERIES)) * 100.0

    report = f"""# Retrieval Evaluation Report (India Policy Corpus)

**Date:** 2026-11-07  
**Engine:** Hybrid BM25 with Metadata Filtering (Jurisdiction: `IN`)  
**Corpus Size:** 17 India Grounded Chunks (100 US Chunks excluded by default)

---

## 1. Summary Performance
- **Total Hand-Crafted Queries:** {len(TEST_QUERIES)}
- **Hit-Rate@1:** {hit_rate_1:.1f}% ({hits_at_1}/{len(TEST_QUERIES)})
- **Hit-Rate@5:** {hit_rate_5:.1f}% ({hits_at_5}/{len(TEST_QUERIES)})

---

## 2. Query Detail and Top Retrieved Sections

| Query | Expected Target | Top Retrieved Section | Hit@5 |
|---|---|---|---|
"""
    for r in results_detail:
        report += f"| {r['query']} | {r['expected_issuer']} ({r['expected_code']}) | {r['top_match']} | {'✅' if r['hit_at_5'] else '❌'} |\n"

    with open("docs/eval_retrieval.md", "w", encoding="utf-8") as f:
        f.write(report)
        
    print(f"Retrieval evaluation complete: Hit-Rate@5 = {hit_rate_5:.1f}%")
    return hit_rate_5

if __name__ == "__main__":
    evaluate_retrieval()

