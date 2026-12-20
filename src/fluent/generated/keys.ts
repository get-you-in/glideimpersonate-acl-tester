import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_case_create: {
                        table: 'sys_security_acl'
                        id: 'b496570acb1742829a10f87cb245237c'
                    }
                    acl_case_delete: {
                        table: 'sys_security_acl'
                        id: 'cd12f5b0bd7e4ed58e6a634d1efb7312'
                    }
                    acl_case_read: {
                        table: 'sys_security_acl'
                        id: '5cd682dbd704423e99ce47ee4f35d11a'
                    }
                    acl_case_write: {
                        table: 'sys_security_acl'
                        id: 'f1a86cc17df3491cb4ef53f0bf1590b8'
                    }
                    acl_result_create: {
                        table: 'sys_security_acl'
                        id: 'ca901dbf76dc4f1180169dcd6f1382e4'
                    }
                    acl_result_delete: {
                        table: 'sys_security_acl'
                        id: '86169681560048f1b4905da7840e278b'
                    }
                    acl_result_read: {
                        table: 'sys_security_acl'
                        id: 'be0643d7edc04244a54bebb4b623b0a2'
                    }
                    acl_result_write: {
                        table: 'sys_security_acl'
                        id: '76d45869adcd4ef7ae08d0fbdb6e22bd'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e259abf0b5174670b013e5838cf598df'
                    }
                    br_validate_test_user: {
                        table: 'sys_script'
                        id: 'c064fb6e8c7449028a426bf758877ee0'
                    }
                    menu_acl_matrix: {
                        table: 'sys_app_application'
                        id: 'c76eea219520465d8b9a11470ed7f8ea'
                    }
                    module_results: {
                        table: 'sys_app_module'
                        id: '00e56f7138714612955bb35bb30d6a50'
                    }
                    module_test_cases: {
                        table: 'sys_app_module'
                        id: '9779128c63c74dbaae809152cf53a61c'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'c5b39990d8a545c093c10448575c6cce'
                    }
                    si_acl_matrix_store: {
                        table: 'sys_script_include'
                        id: '619449e3a02746b0b403f67c248539d0'
                    }
                    src_server_ACLMatrixStore_server_js: {
                        table: 'sys_module'
                        id: '11de5f1660024e81b97a695ed18fd742'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'bad94b676dff4eb8bba8dc00fbac3c1f'
                    }
                    src_server_validateTestUser_server_js: {
                        table: 'sys_module'
                        id: 'ae68cc70c5cb487185d4ec1c3ec39f3a'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '02c3f04e2b23450291a44e83bd6ec2a1'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0539a35d69e149bdbdabad448f2bb3ff'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'query'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0bc26fb2d0b949529307a1c6316457b8'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'hidden_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ea122f004bf44d48167c508dae53015'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'query'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0ec81585198c4aba9945ebe4571c1e90'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_read'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0fb178c7bab54217a9bf84f1ff054a75'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_delete'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '12c2db6c174e405096dcb4f7c36a04bc'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expect_read'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '13408e965da8438098bcce458e0d4905'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_create'
                            value: 'deny'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13fcabe8999f4cb287a7e7e2a88960be'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16f908fb561d4928a27e1fd1d0c976c6'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_read'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '17578770473e46e09986f89a8ad75a2c'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_read'
                            value: 'deny'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '20ef2a9b84464fc19fbcae2e72f78f55'
                        key: {
                            sys_security_acl: 'be0643d7edc04244a54bebb4b623b0a2'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '213ec7a615b64524a97dc21a77bc601b'
                        key: {
                            sys_security_acl: '76d45869adcd4ef7ae08d0fbdb6e22bd'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ce0e9031ea34de09606b242a73a7667'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'tested_as'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '30e36f8bc30247f98e74afc2cd88d4fc'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_delete'
                            value: 'allow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '315bde5b68f04c60bbb83a05165dd73d'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'run_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '32636c4984934de49bea3c585dfc7529'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_delete'
                            value: 'skip'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3a3ca3bee8e246ecbbb4c15be73865a4'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_write'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3aedf57f5fc74b1da4f2529c3abac1ad'
                        key: {
                            sys_security_acl: '5cd682dbd704423e99ce47ee4f35d11a'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c9ba19798074527857ae5a66c99a23b'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'readable_fields'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '45c98755d4254c52ac964615427896fc'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'readable_fields'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '494d29f78e334144a0af34e95a9af077'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '49b0051542174067b1a09a8af0cb65fc'
                        key: {
                            name: 'x_2090076_glideim1.admin'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4a1c544170324179a40790b5455e6306'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4b30e2c8329f485a8d79074594fb6a89'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_write'
                            value: 'allow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c17b1ede09a443c8483316f926070d9'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '4f9877c18d1542dab40c49b3a3591a68'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '557fb0794ec04e8fb640e50d1043f37c'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '561fe536c2e1486ea8f0f80c5f8546b3'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_rows'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56ef9cf9b24c4d22aebb6cb445ba8ab3'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_create'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '57891ec96e0140e1874bb0464a1bae22'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_rows'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5bfd3532dad64d519d2f87da0ac2fcec'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5c209721ee6b4132b7dac09db64bda28'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6029cff0a8394ea6beee3f79fcefb995'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_read'
                            value: 'skip'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '624010456dcd4983b06cfad4fef6bd38'
                        key: {
                            sys_security_acl: 'f1a86cc17df3491cb4ef53f0bf1590b8'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62783354a2b74591a544ff1c3a015959'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6742d3d697284c9eaf2b9182b8494972'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expect_rows'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b6a7d2a906c4560a9ba7f67169d82d7'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'actual'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d5cd56c2f014b78a94a308f2019b767'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'expected'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6faee97db9454126a1ac0de4da38acba'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '71a967768bc046d68fac409d8df72677'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_read'
                            value: 'allow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '71cfff6ac11b47b58d307ea8b80746f2'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expect_delete'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7527ef95a7094926bb0da29937f5d9a3'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'outcome'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7772c06e9a4442379a337f3dd6ff2b70'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expected'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7b20e714feb54302a884f695ab8c5d2a'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_create'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b2a264795844adda00c63563271b567'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_create'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7c2beb75a36a4b2fab58df371c0d046c'
                        key: {
                            name: 'x_2090076_glideim1_result'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7f2d0e7688b64065a07d33dce13b13a8'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8136de03437545448b4b12144f22bc18'
                        key: {
                            sys_security_acl: 'b496570acb1742829a10f87cb245237c'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8227cd4968db4d2b9e91be2b6a7780ed'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'run_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8484167f3aff4639b0899996c4115ff6'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_write'
                            value: 'deny'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '854a4030aac840a1b3c7d8cad1103967'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'tested_as'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8590ee5874a64e3a8d52f51fb5632eef'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'runner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '859c663fae9e42cfba1862223508c121'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'actual'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '89ba931569934b6baffc159281269be7'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8c42d8b296074e78812164235377642d'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_delete'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '8fa60935a6734a6fab2d3fc41032f7be'
                        key: {
                            name: 'x_2090076_glideim1_result'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '925520cfdc71460789043bc988a1c018'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '9340ff19d9764a16989a701e3bd07a47'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9fa7263f65194bdb97770abcdbc55c98'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_write'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a109c770e45147d6936ded8d761cdbe6'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'runner'
                            value: 'safe'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a2329939845c441f8e0c86f165543163'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'tested_as'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a23fdd0733fb45c6b3d4ea30dee41536'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a3b70cbdb7ac4ddeaa5c0ba004ba966f'
                        key: {
                            sys_security_acl: '86169681560048f1b4905da7840e278b'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a7024423e4144e2991ac587c5d661e1f'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'runner'
                            value: 'naive'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a81726dd1a264117b3e005f0e0a372a3'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'actual'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a914d774116143bda19396f0c0fa1a83'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'outcome'
                            value: 'fail'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a94b5372e58d4884b21456ef864bd0c9'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_write'
                            value: 'skip'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'accce8eedd944198bc479993d3d3974e'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'runner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aec4e550788f40718f92ce514c5cb968'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'aef6ddb313ba46bf9bf34c7d32c2f94c'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expect_write'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b1ba4de02eef44d58177df4dd50dfa15'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b2e9811c9881433389dd87d8a239d78f'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'expected'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b4744295ccf74a6885e2dff8c071bc17'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_read'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b4791274585d4603a0a7bf427b692c17'
                        key: {
                            sys_security_acl: 'ca901dbf76dc4f1180169dcd6f1382e4'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b496936016564fde840176b99012c56f'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bda61421e7714f988b218944ac7f0a0d'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c31b6dad17384ed5b618c074406101a8'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'run_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c4732df772424656a4544d5835756d79'
                        key: {
                            name: 'x_2090076_glideim1_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c4ab5adef17f44138397dfbd2438a0f1'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_write'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5c1fb98618647dab76e206db44c9576'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c74562cacb2740af97a957d1463f104d'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca0b3086fe08496e8184eaa0d9a2db4b'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'runner'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ca26bfcaeb0942b1bca587f24727bd2a'
                        key: {
                            list_id: {
                                id: '4f9877c18d1542dab40c49b3a3591a68'
                                key: {
                                    name: 'x_2090076_glideim1_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cfe22267acbf434084d06ab2d4e02e04'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_delete'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd0acd3435c33443bbdf586db0cbf37ad'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expect_create'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd0b9e03fe30e46dfbf292391eadc3d74'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_create'
                            value: 'allow'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd3fd933b965248ff9ab32127310ffb35'
                        key: {
                            name: 'x_2090076_glideim1_case'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd6438fc8ac814465bd1f273bcc56cae5'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'outcome'
                            value: 'pass'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd66d472bffbb4fff855e062dc6491677'
                        key: {
                            sys_security_acl: 'cd12f5b0bd7e4ed58e6a634d1efb7312'
                            sys_user_role: {
                                id: '49b0051542174067b1a09a8af0cb65fc'
                                key: {
                                    name: 'x_2090076_glideim1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd97f1a80650b4abdb9a4d9deb0354e3f'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'case'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'db897cb7a2824ec1b025efe64200e8d8'
                        key: {
                            list_id: {
                                id: '6faee97db9454126a1ac0de4da38acba'
                                key: {
                                    name: 'x_2090076_glideim1_case'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dcae128f74014af183d2c14cdfb6ce32'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dd219093fe2143d5acc2c8ea1643a00b'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'hidden_fields'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e7ee0d850af6473c817043fef19e85b7'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ea82112141b64179ac50fc809bd0ebf9'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'runner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'efbb958ccd5445abb52a7350d4e91366'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_delete'
                            value: 'deny'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f90a2e5ad5d946b58a18b5807ee63769'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f929704270914a95940e82ed09e7365a'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'expect_create'
                            value: 'skip'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f96eb1ec1150478194cc072207a76365'
                        key: {
                            name: 'x_2090076_glideim1_result'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f9982bbd0afe4de0b992eda7733e7473'
                        key: {
                            name: 'x_2090076_glideim1_case'
                            element: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
