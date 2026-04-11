import json
from datetime import datetime
from typing import Dict, Any

class ReportService:
    def generate_json_report(self, score_data: Dict[str, Any], location: Dict[str, float], isochrone_data: Any):
        report = {
            "report_id": f"REP-{int(datetime.now().timestamp())}",
            "generated_at": datetime.now().isoformat(),
            "location": location,
            "analysis": {
                "final_score": score_data["final_score"],
                "breakdown": score_data["breakdown"].model_dump(),
                "isochrones": isochrone_data
            },
            "status": "Final Site Readiness Report"
        }
        return report

report_service = ReportService()
