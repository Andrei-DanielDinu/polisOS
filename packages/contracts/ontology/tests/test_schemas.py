"""Schema validity and instance tests for the v1 core ontology."""
from __future__ import annotations

import json
import unittest
from pathlib import Path

from jsonschema import Draft202012Validator, FormatChecker

ROOT = Path(__file__).resolve().parents[1]
PERSON = "11111111-1111-4111-8111-111111111111"
ORG = "22222222-2222-4222-8222-222222222222"
INST = "33333333-3333-4333-8333-333333333333"
PROBLEM = "44444444-4444-4444-8444-444444444444"
PROJECT = "55555555-5555-4555-8555-555555555555"
EVENT = "66666666-6666-4666-8666-666666666666"
NOW = "2026-11-30T12:00:00Z"


def load(name: str) -> dict:
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def validator(schema: dict) -> Draft202012Validator:
    return Draft202012Validator(schema, format_checker=FormatChecker())


class SchemaTests(unittest.TestCase):
    def test_all_schemas_are_valid_draft_2020_12(self) -> None:
        for name in (
            "person.v1.schema.json",
            "organisation.v1.schema.json",
            "institution.v1.schema.json",
            "problem.v1.schema.json",
            "project.v1.schema.json",
            "domain-event.v1.schema.json",
            "asset.v1.schema.json",
            "location.v1.schema.json",
            "policy.v1.schema.json",
            "process.v1.schema.json",
            "metric.v1.schema.json",
            "account.v1.schema.json",
            "consent-grant.v1.schema.json",
            "mandate.v1.schema.json",
            "service.v1.schema.json",
            "evidence-item.v1.schema.json",
        ):
            with self.subTest(schema=name):
                Draft202012Validator.check_schema(load(name))

    def test_ids_are_unique(self) -> None:
        ids = [
            load(n)["$id"]
            for n in (
                "person.v1.schema.json",
                "organisation.v1.schema.json",
                "institution.v1.schema.json",
                "problem.v1.schema.json",
                "project.v1.schema.json",
                "domain-event.v1.schema.json",
                "asset.v1.schema.json",
                "location.v1.schema.json",
                "policy.v1.schema.json",
                "process.v1.schema.json",
                "metric.v1.schema.json",
                "account.v1.schema.json",
                "consent-grant.v1.schema.json",
                "mandate.v1.schema.json",
                "service.v1.schema.json",
                "evidence-item.v1.schema.json",
            )
        ]
        self.assertEqual(len(ids), len(set(ids)))

    def test_person_valid_and_rejects_rank(self) -> None:
        schema = load("person.v1.schema.json")
        validator(schema).validate(
            {
                "id": PERSON,
                "display_name": "Andrei",
                "locale": "ro-RO",
                "created_at": NOW,
            }
        )
        with self.assertRaises(Exception):
            validator(schema).validate({"id": PERSON, "created_at": NOW, "rank": 1})
        with self.assertRaises(Exception):
            validator(schema).validate({"id": "not-a-uuid", "created_at": NOW})

    def test_organisation_valid(self) -> None:
        validator(load("organisation.v1.schema.json")).validate(
            {
                "id": ORG,
                "name": "Example Cooperative",
                "kind": "cooperative",
                "status": "active",
                "created_at": NOW,
            }
        )

    def test_institution_requires_mandate_source(self) -> None:
        schema = load("institution.v1.schema.json")
        valid = {
            "id": INST,
            "organisation_id": ORG,
            "name": "Example Institution",
            "mandate": {
                "source": "Law 1/2026",
                "scope": "Water service coordination",
                "valid_from": "2026-01-01",
                "responsible_body": "Local council",
            },
            "verified": True,
            "created_at": NOW,
        }
        validator(schema).validate(valid)
        invalid = dict(valid)
        invalid["mandate"] = {
            "scope": "Water service coordination",
            "valid_from": "2026-01-01",
            "responsible_body": "Local council",
        }
        with self.assertRaises(Exception):
            validator(schema).validate(invalid)

    def test_problem_status_enum(self) -> None:
        schema = load("problem.v1.schema.json")
        valid = {
            "id": PROBLEM,
            "title": "Winter food access",
            "description": "Seasonal shortage of affordable vegetables in the commune.",
            "scope": {"description": "Commune, winter months"},
            "affected_scope": "Approximately 150 residents",
            "status": "reported",
            "created_at": NOW,
        }
        validator(schema).validate(valid)
        invalid = dict(valid)
        invalid["status"] = "scored"
        with self.assertRaises(Exception):
            validator(schema).validate(invalid)

    def test_project_requires_charter_and_expiring_roles(self) -> None:
        schema = load("project.v1.schema.json")
        valid = {
            "id": PROJECT,
            "title": "Community storage",
            "objective": "Increase winter food storage capacity.",
            "charter": "Scope: storage only. Success: 30-day buffer.",
            "owner_id": PERSON,
            "status": "approved",
            "milestones": [
                {
                    "id": PROJECT,
                    "title": "Site survey",
                    "due_date": "2026-12-15",
                    "status": "pending",
                }
            ],
            "roles": [
                {
                    "person_id": PERSON,
                    "role": "coordinator",
                    "expires_at": "2027-12-31T00:00:00Z",
                }
            ],
            "created_at": NOW,
        }
        validator(schema).validate(valid)
        invalid = dict(valid)
        invalid["funding"] = {"amount": -1, "currency": "RON"}
        with self.assertRaises(Exception):
            validator(schema).validate(invalid)
        invalid_role = dict(valid)
        invalid_role["roles"] = [{"person_id": PERSON, "role": "coordinator"}]
        with self.assertRaises(Exception):
            validator(schema).validate(invalid_role)

    def test_event_classification_and_type(self) -> None:
        schema = load("domain-event.v1.schema.json")
        valid = {
            "id": EVENT,
            "type": "ProblemReported",
            "version": 1,
            "producer": "problem-api",
            "occurred_at": NOW,
            "subject_id": PROBLEM,
            "classification": "internal",
            "payload": {"status": "reported"},
        }
        validator(schema).validate(valid)
        bad_class = dict(valid)
        bad_class["classification"] = "secret"
        with self.assertRaises(Exception):
            validator(schema).validate(bad_class)
        bad_type = dict(valid)
        bad_type["type"] = "problem_reported"
        with self.assertRaises(Exception):
            validator(schema).validate(bad_type)

    def test_event_payload_is_bounded(self) -> None:
        schema = load("domain-event.v1.schema.json")
        valid = {
            "id": EVENT,
            "type": "ProblemReported",
            "version": 1,
            "producer": "problem-api",
            "occurred_at": NOW,
            "subject_id": PROBLEM,
            "classification": "public",
            "payload": {f"k{i}": i for i in range(21)},
        }
        with self.assertRaises(Exception):
            validator(schema).validate(valid)


    def test_asset_valid_and_rejects_unknown_kind(self) -> None:
        schema = load("asset.v1.schema.json")
        valid = {
            "id": "77777777-7777-4777-8777-777777777777",
            "name": "Community storage shed",
            "kind": "building",
            "status": "active",
            "visibility": "restricted",
            "created_at": NOW,
        }
        validator(schema).validate(valid)
        invalid = dict(valid)
        invalid["kind"] = "unknown"
        with self.assertRaises(Exception):
            validator(schema).validate(invalid)

    def test_location_coordinate_requires_centroid(self) -> None:
        schema = load("location.v1.schema.json")
        valid = {
            "id": "88888888-8888-4888-8888-888888888888",
            "name": "Commune centre",
            "kind": "coordinate",
            "precision": "exact",
            "country_code": "RO",
            "centroid": {"lat": 46.07, "lon": 23.57},
            "created_at": NOW,
        }
        validator(schema).validate(valid)
        invalid = dict(valid)
        invalid.pop("centroid")
        with self.assertRaises(Exception):
            validator(schema).validate(invalid)
        bad_lat = dict(valid)
        bad_lat["centroid"] = {"lat": 91, "lon": 23.57}
        with self.assertRaises(Exception):
            validator(schema).validate(bad_lat)

    def test_policy_law_requires_legal_basis(self) -> None:
        schema = load("policy.v1.schema.json")
        base = {
            "id": "99999999-9999-4999-8999-999999999999",
            "title": "Water service coordination",
            "summary": "Proposal to coordinate water service planning.",
            "owner_organisation_id": ORG,
            "instrument": "proposal",
            "status": "proposed",
            "created_at": NOW,
        }
        validator(schema).validate(base)
        law = dict(base)
        law["instrument"] = "law"
        law["status"] = "approved"
        with self.assertRaises(Exception):
            validator(schema).validate(law)
        law["legal_basis"] = "Law 1/2026"
        validator(schema).validate(law)

    def test_process_appeal_requires_appeal_step(self) -> None:
        schema = load("process.v1.schema.json")
        base = {
            "id": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
            "name": "Permit application",
            "owner_organisation_id": ORG,
            "version": 1,
            "status": "draft",
            "appeal_available": True,
            "steps": [
                {
                    "id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb1",
                    "name": "Submit application",
                    "order": 1,
                    "kind": "submission",
                    "responsible_role": "applicant",
                }
            ],
            "created_at": NOW,
        }
        with self.assertRaises(Exception):
            validator(schema).validate(base)
        base["steps"].append(
            {
                "id": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb2",
                "name": "Appeal decision",
                "order": 2,
                "kind": "appeal",
                "responsible_role": "independent reviewer",
            }
        )
        validator(schema).validate(base)

    def test_metric_rejects_individual_sanction(self) -> None:
        schema = load("metric.v1.schema.json")
        base = {
            "id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
            "name": "Food coverage",
            "definition": "Share of monthly food demand met from local production.",
            "owner_organisation_id": ORG,
            "unit": "ratio",
            "cadence": "monthly",
            "value_type": "ratio",
            "subject_level": "aggregate",
            "uncertainty": {"method": "range", "value": 0.05},
            "permitted_interpretation": "Community-level planning only.",
            "sanction_use": False,
            "created_at": NOW,
        }
        validator(schema).validate(base)
        individual = dict(base)
        individual["subject_level"] = "individual"
        with self.assertRaises(Exception):
            validator(schema).validate(individual)
        individual["legal_basis"] = "Consent grant"
        validator(schema).validate(individual)
        sanction = dict(base)
        sanction["sanction_use"] = True
        with self.assertRaises(Exception):
            validator(schema).validate(sanction)

    def test_account_is_not_a_legal_identity(self) -> None:
        schema = load("account.v1.schema.json")
        valid = {
            "id": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
            "status": "active",
            "mfa_enabled": True,
            "created_at": NOW,
        }
        validator(schema).validate(valid)
        bad_status = dict(valid)
        bad_status["status"] = "verified"
        with self.assertRaises(Exception):
            validator(schema).validate(bad_status)
        dossier = dict(valid)
        dossier["legal_name"] = "Andrei"
        with self.assertRaises(Exception):
            validator(schema).validate(dossier)

    def test_consent_withdrawal_requires_timestamp(self) -> None:
        schema = load("consent-grant.v1.schema.json")
        base = {
            "id": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
            "person_id": PERSON,
            "purpose": "Service demand research",
            "scope": "Monthly aggregate service demand only",
            "version": 1,
            "granted_at": NOW,
            "status": "active",
        }
        validator(schema).validate(base)
        withdrawn = dict(base)
        withdrawn["status"] = "withdrawn"
        with self.assertRaises(Exception):
            validator(schema).validate(withdrawn)
        withdrawn["withdrawn_at"] = NOW
        validator(schema).validate(withdrawn)

    def test_revoked_mandate_requires_timestamp(self) -> None:
        schema = load("mandate.v1.schema.json")
        base = {
            "id": "ffffffff-ffff-4fff-8fff-ffffffffffff",
            "institution_id": INST,
            "source": "Law 1/2026",
            "scope": "Water service coordination",
            "valid_from": "2026-01-01",
            "responsible_body": "Local council",
            "status": "active",
            "created_at": NOW,
        }
        validator(schema).validate(base)
        revoked = dict(base)
        revoked["status"] = "revoked"
        with self.assertRaises(Exception):
            validator(schema).validate(revoked)
        revoked["revoked_at"] = NOW
        validator(schema).validate(revoked)

    def test_service_never_grants_entitlement(self) -> None:
        schema = load("service.v1.schema.json")
        base = {
            "id": "12121212-1212-4212-8212-121212121212",
            "name": "Winter food support",
            "owner_organisation_id": ORG,
            "description": "Seasonal food support for registered residents.",
            "eligibility": "Registered residents below the local threshold.",
            "access_path": "Commune office, weekdays",
            "status": "active",
            "grants_entitlement": False,
            "created_at": NOW,
        }
        validator(schema).validate(base)
        invalid = dict(base)
        invalid["grants_entitlement"] = True
        with self.assertRaises(Exception):
            validator(schema).validate(invalid)

    def test_evidence_verified_and_corrected_states(self) -> None:
        schema = load("evidence-item.v1.schema.json")
        base = {
            "id": "13131313-1313-4313-8313-131313131313",
            "source": "Commune register",
            "method": "Aggregate count of registered households",
            "collected_at": NOW,
            "license": "unknown",
            "uncertainty": {"method": "none"},
            "correction_history": [],
            "status": "unverified",
            "created_at": NOW,
        }
        validator(schema).validate(base)
        verified = dict(base)
        verified["status"] = "verified"
        with self.assertRaises(Exception):
            validator(schema).validate(verified)
        verified["verified_at"] = NOW
        validator(schema).validate(verified)
        corrected = dict(base)
        corrected["status"] = "corrected"
        with self.assertRaises(Exception):
            validator(schema).validate(corrected)
        corrected["correction_history"] = [{"at": NOW, "note": "Count revised from 148 to 150."}]
        validator(schema).validate(corrected)

if __name__ == "__main__":
    unittest.main()
